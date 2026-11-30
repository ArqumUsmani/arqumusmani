#!/usr/bin/env node
// Turns a cut-out portrait / 3D character (PNG with a transparent
// background) into the hero figure at public/about/hero-figure.webp.
//
//   node scripts/make-hero-figure.mjs design-assets/portraits/character.png
//
// Default input is the current photo cut-out. Swap in the 3D character by
// passing its path; the hero picks the new file up with no code changes.
import sharp from "sharp";

const input = process.argv[2] || "design-assets/portraits/Front.png";
const output = "public/about/hero-figure.webp";

const image = sharp(input).trim({ threshold: 1 }).resize({ height: 1400, withoutEnlargement: true });
const info = await image.webp({ quality: 86, alphaQuality: 90 }).toFile(output);

console.log(`${input} → ${output} (${info.width}×${info.height}, ${Math.round(info.size / 1024)} KB)`);
