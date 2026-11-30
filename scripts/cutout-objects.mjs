#!/usr/bin/env node
// Cuts the interest renders and the peacock feather out of their studio
// backgrounds (design-assets/objects/*.jpg) into public/objects/.
//
//   <name>.webp    the object on a transparent square canvas (its floor
//                  shadow is dropped; the page draws one that stays put
//                  while the object floats)
//   feather.webp   the feather (white background turned to alpha)
//
// Also writes components/art/object-sizes.ts: each image's size and, for the
// objects, the footprint the page's contact shadow sits under.
//
//   node scripts/cutout-objects.mjs
import { mkdir, writeFile } from "node:fs/promises";
import sharp from "sharp";

const SRC = "design-assets/objects";
const OUT = "public/objects";
const OBJECTS = ["controller", "cat", "helmet", "globe"];
const OUT_W = 800; // object canvas width; tiles show them ~300px wide
await mkdir(OUT, { recursive: true });

const sizes = {};

/* ---------- Objects on grey ---------- */
for (const name of OBJECTS) {
  const { data: px, info } = await sharp(`${SRC}/${name}.jpg`).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const W = info.width;
  const H = info.height;
  // Flood tests read a lightly blurred copy, so JPEG noise in the flat
  // backdrop doesn't look like an edge.
  const sm = await sharp(`${SRC}/${name}.jpg`).removeAlpha().blur(1.6).raw().toBuffer();
  const L = (k) => 0.299 * sm[k * 3] + 0.587 * sm[k * 3 + 1] + 0.114 * sm[k * 3 + 2];
  const spread = (k) => Math.max(sm[k * 3], sm[k * 3 + 1], sm[k * 3 + 2]) - Math.min(sm[k * 3], sm[k * 3 + 1], sm[k * 3 + 2]);

  // Background brightness: median of the border.
  const border = [];
  for (let x = 0; x < W; x += 7) border.push(L(x), L((H - 1) * W + x));
  for (let y = 0; y < H; y += 7) border.push(L(y * W), L(y * W + W - 1));
  border.sort((a, b) => a - b);
  const bgL = border[border.length >> 1];

  // Flood from the border through neutral pixels that change slowly (the
  // backdrop and soft shadows). A sharp step means an object edge: stop.
  const bg = new Uint8Array(W * H);
  const stack = [];
  const ok = (k) => spread(k) <= 16 && L(k) <= bgL + (spread(k) <= 10 ? 22 : 8) && L(k) >= 95; // the lit floor near an object is brighter than the corners
  const visit = (k, from) => {
    if (bg[k] || !ok(k)) return;
    if (from >= 0 && Math.abs(L(k) - L(from)) > 2.5) return;
    bg[k] = 1;
    stack.push(k);
  };
  for (let x = 0; x < W; x++) {
    visit(x, -1);
    visit((H - 1) * W + x, -1);
  }
  for (let y = 0; y < H; y++) {
    visit(y * W, -1);
    visit(y * W + W - 1, -1);
  }
  while (stack.length) {
    const k = stack.pop();
    const x = k % W;
    if (x > 0) visit(k - 1, k);
    if (x < W - 1) visit(k + 1, k);
    if (k >= W) visit(k - W, k);
    if (k < W * (H - 1)) visit(k + W, k);
  }

  // Backdrop pockets the flood couldn't reach (e.g. floor showing between a
  // grip and its shadow): near-backdrop, fully neutral pixels join the
  // backdrop, but only when they connect to backdrop already found, so
  // light patches inside the object (silver trim, decals) stay put.
  {
    const pocket = (k) => !bg[k] && spread(k) <= 8 && L(k) >= bgL - 14 && L(k) <= bgL + 6;
    const grow = [];
    for (let k = 0; k < W * H; k++) if (bg[k]) grow.push(k);
    while (grow.length) {
      const k = grow.pop();
      const x = k % W;
      for (const n of [x > 0 ? k - 1 : -1, x < W - 1 ? k + 1 : -1, k - W, k + W]) {
        if (n < 0 || n >= W * H || !pocket(n)) continue;
        bg[n] = 1;
        grow.push(n);
      }
    }
  }

  // Object alpha: everything not flooded, edge softened by a pixel.
  const mask = Buffer.alloc(W * H);
  for (let k = 0; k < W * H; k++) mask[k] = bg[k] ? 0 : 255;

  // The globe is a sphere: clip it to the circle of its dark body, which also
  // drops backdrop caught inside the glowing arcs at its rim.
  if (name === "globe") {
    let gx0 = W, gx1 = 0, gy0 = H, gy1 = 0;
    for (let k = 0; k < W * H; k++)
      if (L(k) < 90) {
        const x = k % W, y = (k / W) | 0;
        gx0 = Math.min(gx0, x); gx1 = Math.max(gx1, x); gy0 = Math.min(gy0, y); gy1 = Math.max(gy1, y);
      }
    const ccx = (gx0 + gx1) / 2, ccy = (gy0 + gy1) / 2, rr = Math.max(gx1 - gx0, gy1 - gy0) / 2 + 2;
    for (let k = 0; k < W * H; k++) if (Math.hypot((k % W) - ccx, ((k / W) | 0) - ccy) > rr) mask[k] = 0;
  }
  const soft = await sharp(mask, { raw: { width: W, height: H, channels: 1 } }).blur(1).extractChannel(0).raw().toBuffer();

  const obj = Buffer.alloc(W * H * 4);
  let x0 = W, y0 = H, x1 = 0, y1 = 0;
  for (let k = 0; k < W * H; k++) {
    const a = soft[k];
    if (!a) continue;
    obj[k * 4] = px[k * 3];
    obj[k * 4 + 1] = px[k * 3 + 1];
    obj[k * 4 + 2] = px[k * 3 + 2];
    obj[k * 4 + 3] = a;
    if (a > 8) {
      const x = k % W, y = (k / W) | 0;
      x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y);
    }
  }

  // Footprint: where the object meets the floor (its lowest 18%), so the
  // page can draw a soft contact shadow under it that stays put while the
  // object floats. In % of the square canvas.
  const oh = y1 - y0;
  let fx0 = W, fx1 = 0;
  for (let y = Math.round(y1 - oh * 0.18); y <= y1; y++)
    for (let x = x0; x <= x1; x++)
      if (soft[y * W + x] > 128) {
        fx0 = Math.min(fx0, x);
        fx1 = Math.max(fx1, x);
      }

  // Square canvas centred on the object.
  const pad = 24;
  const side = Math.max(x1 - x0, y1 - y0) + pad * 2;
  const cx = (x0 + x1) >> 1, cy = (y0 + y1) >> 1;
  const left = cx - (side >> 1), top = cy - (side >> 1);
  const big = await sharp(obj, { raw: { width: W, height: H, channels: 4 } })
    .extend({ top: side, bottom: side, left: side, right: side, background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .raw()
    .toBuffer({ resolveWithObject: true });
  await sharp(big.data, { raw: big.info })
    .extract({ left: side + left, top: side + top, width: side, height: side })
    .resize(OUT_W, OUT_W)
    .webp({ quality: 86, alphaQuality: 90 })
    .toFile(`${OUT}/${name}.webp`);
  const pct = (v) => +((v / side) * 100).toFixed(2);
  sizes[name] = { width: OUT_W, height: OUT_W, foot: { x: pct((fx0 + fx1) / 2 - left), y: pct(y1 - top), w: pct(fx1 - fx0) } };
  console.log(`${name}: backdrop L=${bgL.toFixed(0)}, object ${x1 - x0}×${oh}, foot ${JSON.stringify(sizes[name].foot)}`);
}

/* ---------- Feather on white: colour-to-alpha ---------- */
{
  const { data: px, info } = await sharp(`${SRC}/feather.jpg`).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const N = info.width * info.height;
  const out = Buffer.alloc(N * 4);
  for (let k = 0; k < N; k++) {
    const r = px[k * 3], g = px[k * 3 + 1], b = px[k * 3 + 2];
    const d = Math.max(255 - r, 255 - g, 255 - b);
    const a = Math.max(0, Math.min(1, (d - 6) / 200)); // ignore JPEG noise near white; barbs stay crisp
    if (!a) continue;
    // Un-premultiply from white so thin barbs keep their colour.
    for (let c = 0; c < 3; c++) out[k * 4 + c] = Math.max(0, Math.min(255, Math.round(255 - (255 - px[k * 3 + c]) / Math.max(a, d / 255))));
    out[k * 4 + 3] = Math.round(a * 255);
  }
  const trimmed = await sharp(out, { raw: { width: info.width, height: info.height, channels: 4 } }).png().toBuffer();
  const t = await sharp(trimmed).trim({ threshold: 0 }).toBuffer({ resolveWithObject: true });
  const H_OUT = 480;
  const meta = await sharp(t.data).resize({ height: H_OUT }).webp({ quality: 90, alphaQuality: 95 }).toFile(`${OUT}/feather.webp`);
  sizes.feather = { width: meta.width, height: meta.height };
  console.log(`feather: ${meta.width}×${meta.height}`);
}

await writeFile(
  "components/art/object-sizes.ts",
  `// Generated by scripts/cutout-objects.mjs. Image sizes in public/objects/.\nexport const OBJECT_SIZES = ${JSON.stringify(sizes, null, 2)} as const;\n`,
);
