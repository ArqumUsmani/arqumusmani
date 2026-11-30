#!/usr/bin/env node
// Splits the 3D character cut-out into animatable layers for the hero:
//
//   public/character/body.webp      everything except the waving forearm + irises
//   public/character/arm.webp       the raised forearm and hand (rotates at the elbow)
//   public/character/iris-l.webp    left iris (follows the cursor)
//   public/character/iris-r.webp    right iris
//   public/character/eye-l.png      left eye opening (mask for iris + eyelid)
//   public/character/eye-r.png      right eye opening
//   components/home/character-rig.ts  pivots, boxes and colours in % of the canvas
//
// Every layer shares one canvas, so they stack with `inset: 0` and line up.
// Coordinates below are pixels in design-assets/character/source.jpg.
//
//   node scripts/cutout-character.mjs && node scripts/make-character-rig.mjs
import { writeFile, mkdir } from "node:fs/promises";
import sharp from "sharp";

const SRC = "design-assets/character/cutout.png";
const OUT = "public/character";
const CANVAS = { x: 440, y: 170, w: 1160, h: 1900 }; // head to knees, with room for the wave
const OUT_W = 800; // output width; height follows

const ARM = { box: [1180, 980, 1530, 1465], pivot: [1225, 1392], patch: { cx: 1196, cy: 1345, rx: 70, ry: 90 } };
const EYES = {
  l: { cx: 765, cy: 780, r: 46, box: [672, 712, 842, 834], skin: [745, 848] },
  r: { cx: 1024, cy: 753, r: 46, box: [958, 692, 1128, 806], skin: [1020, 822] },
};

await mkdir(OUT, { recursive: true });
const { data: px, info } = await sharp(SRC).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
const W = info.width;
const H = info.height;
const at = (x, y) => (y * W + x) * 4;
const lum = (i) => 0.299 * px[i] + 0.587 * px[i + 1] + 0.114 * px[i + 2];
const sat = (i) => Math.max(px[i], px[i + 1], px[i + 2]) - Math.min(px[i], px[i + 1], px[i + 2]);

const body = Buffer.from(px);
const blank = () => Buffer.alloc(W * H * 4);

/* ---------- Arm: skin pixels of the raised forearm + hand ---------- */
const arm = blank();
const armMask = new Float32Array(W * H);
{
  const [x0, y0, x1, y1] = ARM.box;
  for (let y = y0; y <= y1; y++)
    for (let x = x0; x <= x1; x++) {
      const i = at(x, y);
      const r = px[i], b = px[i + 2];
      if (px[i + 3] > 0 && r > 125 && r - b > 22) armMask[y * W + x] = 1;
    }
  // Grow by 2px so the anti-aliased rim goes with the arm, not the body.
  for (let pass = 0; pass < 2; pass++) {
    const grown = armMask.slice();
    for (let y = y0; y <= y1; y++)
      for (let x = x0; x <= x1; x++) {
        const k = y * W + x;
        if (armMask[k]) continue;
        const i = at(x, y);
        const dark = lum(i) < 70; // keep the sleeve in the body
        if (!dark && px[i + 3] > 0 && (armMask[k - 1] || armMask[k + 1] || armMask[k - W] || armMask[k + W])) grown[k] = 1;
      }
    armMask.set(grown);
  }
  for (let k = 0; k < W * H; k++) {
    if (!armMask[k]) continue;
    const i = k * 4;
    arm[i] = px[i]; arm[i + 1] = px[i + 1]; arm[i + 2] = px[i + 2]; arm[i + 3] = px[i + 3];
    body[i + 3] = 0;
  }
  // A skin patch that extends the forearm up inside the sleeve. The arm draws
  // behind the body and the patch only covers opaque sleeve pixels, so at
  // rest it is hidden; as the forearm swings, the patch turns with it and
  // fills what would otherwise be a gap at the cuff.
  const { cx, cy, rx, ry } = ARM.patch;
  const sample = at(1262, 1368);
  for (let y = cy - ry; y <= cy + ry; y++)
    for (let x = cx - rx; x <= cx + rx; x++) {
      if (((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 > 1) continue;
      const i = at(x, y);
      if (arm[i + 3] || body[i + 3] < 250 || lum(i) > 90) continue;
      arm[i] = px[sample]; arm[i + 1] = px[sample + 1]; arm[i + 2] = px[sample + 2]; arm[i + 3] = 255;
    }
}

/* ---------- Eyes: opening mask, iris layer, sclera fill behind the iris ---------- */
const eyeOut = {};
for (const [side, e] of Object.entries(EYES)) {
  const [x0, y0, x1, y1] = e.box;
  const inIris = (x, y, pad = 0) => (x - e.cx) ** 2 + (y - e.cy) ** 2 <= (e.r + pad) ** 2;
  const isSclera = (i) => lum(i) > 150 && sat(i) < 48;

  // The opening is the convex hull of the visible white of the eye. Across
  // the iris that hull runs as a chord a touch inside the lid, so the iris
  // only ever moves, and the white is only ever filled, inside the eye.
  const pts = [];
  for (let y = y0; y <= y1; y++)
    for (let x = x0; x <= x1; x++) if (!inIris(x, y, 1) && isSclera(at(x, y))) pts.push([x, y]);
  pts.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const cross = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const lower = [];
  for (const p of pts) {
    while (lower.length >= 2 && cross(lower[lower.length - 2], lower[lower.length - 1], p) <= 0) lower.pop();
    lower.push(p);
  }
  const upper = [];
  for (const p of [...pts].reverse()) {
    while (upper.length >= 2 && cross(upper[upper.length - 2], upper[upper.length - 1], p) <= 0) upper.pop();
    upper.push(p);
  }
  const poly = [...lower.slice(0, -1), ...upper.slice(0, -1)];
  const inPoly = (x, y) => {
    let inside = false;
    for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
      const [xi, yi] = poly[i], [xj, yj] = poly[j];
      if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside;
    }
    return inside;
  };
  const open = Buffer.alloc(W * H);
  let xMin = W, xMax = 0, yMin = H, yMax = 0;
  for (let y = y0; y <= y1; y++)
    for (let x = x0; x <= x1; x++)
      if (inPoly(x, y)) {
        open[y * W + x] = 255;
        xMin = Math.min(xMin, x); xMax = Math.max(xMax, x); yMin = Math.min(yMin, y); yMax = Math.max(yMax, y);
      }

  // Sclera colour per row (median of the visible white), to fill behind the iris.
  const rowColour = new Map();
  for (let y = y0; y <= y1; y++) {
    const row = [];
    for (let x = xMin; x <= xMax; x++) if (open[y * W + x] && !inIris(x, y, 3) && isSclera(at(x, y))) row.push(at(x, y));
    if (row.length) {
      row.sort((a, b) => lum(a) - lum(b));
      rowColour.set(y, row[Math.floor(row.length / 2)]);
    }
  }
  const colourAt = (y) => {
    for (let d = 0; d < 80; d++) {
      if (rowColour.has(y + d)) return rowColour.get(y + d);
      if (rowColour.has(y - d)) return rowColour.get(y - d);
    }
    return at(e.cx - e.r - 8, e.cy);
  };

  const iris = blank();
  for (let y = e.cy - e.r - 3; y <= e.cy + e.r + 3; y++)
    for (let x = e.cx - e.r - 3; x <= e.cx + e.r + 3; x++) {
      if (!inIris(x, y, 2) || !open[y * W + x]) continue;
      const i = at(x, y);
      iris[i] = px[i]; iris[i + 1] = px[i + 1]; iris[i + 2] = px[i + 2]; iris[i + 3] = 255;
      const c = colourAt(y);
      body[i] = px[c]; body[i + 1] = px[c + 1]; body[i + 2] = px[c + 2];
    }

  // Skin below the eye (inside the lens) colours the blinking lid.
  const skin = at(...e.skin);
  eyeOut[side] = { iris, open, skin: `rgb(${px[skin]} ${px[skin + 1]} ${px[skin + 2]})`, xMin, xMax, top: yMin, bottom: yMax, cx: e.cx, cy: e.cy };
}

/* ---------- Write layers, cropped to the canvas and scaled ---------- */
const scale = OUT_W / CANVAS.w;
const OUT_H = Math.round(CANVAS.h * scale);
const crop = (buf, channels) =>
  sharp(buf, { raw: { width: W, height: H, channels } }).extract({ left: CANVAS.x, top: CANVAS.y, width: CANVAS.w, height: CANVAS.h }).resize(OUT_W, OUT_H);

await crop(body, 4).webp({ quality: 88, alphaQuality: 92 }).toFile(`${OUT}/body.webp`);
await crop(arm, 4).webp({ quality: 88, alphaQuality: 92 }).toFile(`${OUT}/arm.webp`);
for (const side of ["l", "r"]) {
  await crop(eyeOut[side].iris, 4).webp({ quality: 90, alphaQuality: 95 }).toFile(`${OUT}/iris-${side}.webp`);
  // Mask: white opening on transparent, as a PNG (masks need alpha).
  const open = eyeOut[side].open;
  const rgba = Buffer.alloc(W * H * 4);
  for (let k = 0; k < W * H; k++) if (open[k]) { rgba[k * 4] = rgba[k * 4 + 1] = rgba[k * 4 + 2] = 255; rgba[k * 4 + 3] = open[k]; }
  await crop(rgba, 4).png({ compressionLevel: 9, palette: true }).toFile(`${OUT}/eye-${side}.png`);
}

const pctX = (x) => +(((x - CANVAS.x) / CANVAS.w) * 100).toFixed(3);
const pctY = (y) => +(((y - CANVAS.y) / CANVAS.h) * 100).toFixed(3);
const eye = (side) => {
  const e = eyeOut[side];
  return {
    // Lid box: the eye opening's bounds, as % of the canvas.
    left: pctX(e.xMin), top: pctY(e.top - 2), width: +(((e.xMax - e.xMin) / CANVAS.w) * 100).toFixed(3), height: +(((e.bottom - e.top + 4) / CANVAS.h) * 100).toFixed(3),
    centre: [pctX(e.cx), pctY(e.cy)],
    skin: e.skin,
  };
};
const rig = {
  width: OUT_W,
  height: OUT_H,
  armPivot: [pctX(ARM.pivot[0]), pctY(ARM.pivot[1])],
  eyes: { l: eye("l"), r: eye("r") },
  // Iris travel in % of the canvas (≈14px sideways, 9px down in the source; never up, the lower lid hides an uneven edge).
  irisTravel: { x: +((14 / CANVAS.w) * 100).toFixed(3), down: +((9 / CANVAS.h) * 100).toFixed(3), up: 0 },
};
await writeFile(
  "components/home/character-rig.ts",
  `// Generated by scripts/make-character-rig.mjs. Do not edit by hand.\n// All positions are % of the shared layer canvas.\nexport const RIG = ${JSON.stringify(rig, null, 2)} as const;\n`,
);
console.log(`layers → ${OUT} (${OUT_W}×${OUT_H})`, JSON.stringify(rig));
