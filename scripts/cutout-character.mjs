#!/usr/bin/env node
// Cuts a character rendered on a light, neutral studio background out to a
// transparent PNG: flood-fills the background from the image border (light,
// unsaturated pixels only, so skin and clothes stop the fill), then softens
// the edge by a pixel for anti-aliasing.
//
//   node scripts/cutout-character.mjs design-assets/character/source.jpg design-assets/character/cutout.png
import sharp from "sharp";

const [input = "design-assets/character/source.jpg", output = "design-assets/character/cutout.png"] = process.argv.slice(2);

const { data, info } = await sharp(input).removeAlpha().raw().toBuffer({ resolveWithObject: true });
const { width: W, height: H } = info;

// Light (min channel >= 175) and grey (spread <= 14) counts as background,
// which also catches the soft contact shadow under the shoes.
const isBg = (i) => {
  const r = data[i * 3], g = data[i * 3 + 1], b = data[i * 3 + 2];
  return Math.min(r, g, b) >= 175 && Math.max(r, g, b) - Math.min(r, g, b) <= 14;
};

const bg = new Uint8Array(W * H);
const stack = [];
const seed = (i) => {
  if (!bg[i] && isBg(i)) {
    bg[i] = 1;
    stack.push(i);
  }
};
for (let x = 0; x < W; x++) {
  seed(x);
  seed((H - 1) * W + x);
}
for (let y = 0; y < H; y++) {
  seed(y * W);
  seed(y * W + W - 1);
}
while (stack.length) {
  const i = stack.pop();
  const x = i % W;
  if (x > 0) seed(i - 1);
  if (x < W - 1) seed(i + 1);
  if (i >= W) seed(i - W);
  if (i < W * (H - 1)) seed(i + W);
}

const alpha = Buffer.alloc(W * H);
for (let i = 0; i < W * H; i++) alpha[i] = bg[i] ? 0 : 255;

// Feather the edge: a light blur, then pull the halo in so no grey rim remains.
const soft = await sharp(alpha, { raw: { width: W, height: H, channels: 1 } }).blur(1.2).extractChannel(0).raw().toBuffer();
for (let i = 0; i < W * H; i++) soft[i] = Math.max(0, Math.min(255, (soft[i] - 64) * 1.34));

await sharp(data, { raw: { width: W, height: H, channels: 3 } })
  .joinChannel(soft, { raw: { width: W, height: H, channels: 1 } })
  .png()
  .toFile(output);

console.log(`${input} → ${output} (${W}×${H})`);
