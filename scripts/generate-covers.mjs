#!/usr/bin/env node
// Generates the abstract, NDA-safe cover art for each flagship case study:
// a schematic "redrawn" composition per project in the site palette. Real
// screenshots can replace any of these later — just drop a cover.(webp|png)
// into public/work/<slug>/ and point the MDX frontmatter `cover` at it.
//
//   node scripts/generate-covers.mjs
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const W = 1600;
const H = 1000;
const BG = "#141413";
const LINE = "#2c2c2a";
const BONE = "#f2efe8";
const DIM = "#8a8883";
const ACCENT = "#e9a23b";

const rect = (x, y, w, h, { fill = "none", stroke = LINE, r = 14, sw = 2, op = 1 } = {}) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" opacity="${op}"/>`;
const bar = (x, y, w, h = 14, fill = LINE, r = 7) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}"/>`;
const circle = (cx, cy, rr, { fill = "none", stroke = LINE, sw = 2 } = {}) =>
  `<circle cx="${cx}" cy="${cy}" r="${rr}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`;
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const text = (x, y, s, { size = 22, fill = DIM, weight = 500, family = "ui-monospace, monospace", ls = 2 } = {}) =>
  `<text x="${x}" y="${y}" font-family="${family}" font-size="${size}" font-weight="${weight}" letter-spacing="${ls}" fill="${fill}">${esc(s)}</text>`;

function frame(inner, label) {
  const dots = [];
  for (let x = 40; x < W; x += 40) for (let y = 40; y < H; y += 40) dots.push(`<circle cx="${x}" cy="${y}" r="1.2" fill="#242422"/>`);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
<rect width="${W}" height="${H}" fill="${BG}"/>
<g>${dots.join("")}</g>
<radialGradient id="glow" cx="0.75" cy="0.2" r="0.6"><stop offset="0" stop-color="${ACCENT}" stop-opacity="0.10"/><stop offset="1" stop-color="${ACCENT}" stop-opacity="0"/></radialGradient>
<rect width="${W}" height="${H}" fill="url(#glow)"/>
${inner}
${text(64, H - 56, label.toUpperCase(), { size: 20 })}
${text(W - 330, H - 56, "VISUALS REDRAWN · NDA", { size: 20 })}
</svg>`;
}

// Browser-window chrome used by the web-app compositions.
function windowChrome(x, y, w, h) {
  return [
    rect(x, y, w, h, { fill: "#181817" }),
    `<line x1="${x}" y1="${y + 56}" x2="${x + w}" y2="${y + 56}" stroke="${LINE}" stroke-width="2"/>`,
    circle(x + 32, y + 28, 7, { fill: LINE, stroke: "none" }),
    circle(x + 56, y + 28, 7, { fill: LINE, stroke: "none" }),
    circle(x + 80, y + 28, 7, { fill: LINE, stroke: "none" }),
  ].join("");
}

const covers = {
  "enwage-hcm": () => {
    const x = 180, y = 140, w = 1240, h = 680;
    const sidebar = [0, 1, 2, 3, 4, 5].map((i) => bar(x + 36, y + 110 + i * 52, i === 2 ? 170 : 140, 16, i === 2 ? ACCENT : LINE)).join("");
    const steps = [0, 1, 2, 3].map((i) => {
      const cx = x + 380 + i * 230;
      return circle(cx, y + 150, 22, { fill: i < 2 ? ACCENT : "none", stroke: i < 2 ? ACCENT : LINE }) +
        (i < 3 ? `<line x1="${cx + 30}" y1="${y + 150}" x2="${cx + 200}" y2="${y + 150}" stroke="${i < 1 ? ACCENT : LINE}" stroke-width="3"/>` : "");
    }).join("");
    const rows = [0, 1, 2, 3, 4].map((i) => rect(x + 320, y + 240 + i * 78, 860, 58, { fill: i === 1 ? "#1f1f1d" : "none" }) + bar(x + 350, y + 262 + i * 78, 200) + bar(x + 640, y + 262 + i * 78, 120) + bar(x + 1040, y + 262 + i * 78, 100, 14, i === 1 ? ACCENT : LINE)).join("");
    return frame(windowChrome(x, y, w, h) + `<line x1="${x + 280}" y1="${y + 56}" x2="${x + 280}" y2="${y + h}" stroke="${LINE}" stroke-width="2"/>` + sidebar + steps + rows, "Enwage · HCM & payroll");
  },
  "byco-fuel-automation": () => {
    const tanks = [0, 1, 2].map((i) => {
      const x = 200 + i * 250, lvl = [0.72, 0.38, 0.86][i];
      return rect(x, 260, 170, 420, { r: 28 }) + `<rect x="${x + 10}" y="${270 + 400 * (1 - lvl)}" width="150" height="${400 * lvl}" rx="20" fill="${i === 1 ? ACCENT : "#2a2a28"}" opacity="${i === 1 ? 0.9 : 1}"/>` + text(x + 40, 730, `T-0${i + 1}`, { size: 22 });
    }).join("");
    const chart = windowChrome(1000, 200, 420, 520) + `<polyline points="1030,600 1090,560 1150,580 1210,470 1270,500 1330,380 1390,420" fill="none" stroke="${ACCENT}" stroke-width="4" stroke-linejoin="round"/>` + [0, 1, 2].map((i) => bar(1030, 300 + i * 40, 240 - i * 50)).join("") + circle(1330, 380, 9, { fill: ACCENT, stroke: "none" });
    const links = `<path d="M370 470 C 600 470, 760 420, 1000 420" fill="none" stroke="${LINE}" stroke-width="2" stroke-dasharray="8 10"/><path d="M870 470 C 920 470, 940 440, 1000 440" fill="none" stroke="${LINE}" stroke-width="2" stroke-dasharray="8 10"/>`;
    return frame(links + tanks + chart, "Byco · fuel-station automation");
  },
  "engro-rfid-fleet": () => {
    const gate = rect(260, 300, 40, 420, { fill: LINE, stroke: "none", r: 8 }) + rect(1300, 300, 40, 420, { fill: LINE, stroke: "none", r: 8 }) + rect(260, 280, 1080, 40, { fill: "#1f1f1d", r: 8 });
    const waves = [0, 1, 2].map((i) => `<path d="M ${800 - 60 - i * 40} ${360 + i * 10} Q 800 ${400 + i * 40} ${800 + 60 + i * 40} ${360 + i * 10}" fill="none" stroke="${ACCENT}" stroke-opacity="${0.9 - i * 0.25}" stroke-width="4"/>`).join("");
    const truck = rect(560, 520, 360, 160, { fill: "#1d1d1b", r: 18 }) + rect(920, 570, 140, 110, { fill: "#1d1d1b", r: 18 }) + circle(640, 700, 34, { fill: BG }) + circle(990, 700, 34, { fill: BG }) + rect(740, 560, 80, 44, { fill: ACCENT, stroke: "none", r: 8 });
    const log = [0, 1, 2, 3].map((i) => bar(1380, 360 + i * 46, 140 - i * 18, 14, i === 0 ? ACCENT : LINE)).join("");
    return frame(gate + waves + truck + `<line x1="160" y1="740" x2="1440" y2="740" stroke="${LINE}" stroke-width="2"/>` + log, "Engro Polymer · RFID fleet");
  },
  "stella-health-platform": () => {
    const shield = `<path d="M800 210 L 980 280 L 980 470 C 980 600, 890 690, 800 730 C 710 690, 620 600, 620 470 L 620 280 Z" fill="#191918" stroke="${ACCENT}" stroke-width="4"/>` + rect(745, 430, 110, 100, { fill: ACCENT, stroke: "none", r: 14 }) + `<path d="M765 430 v-30 a35 35 0 0 1 70 0 v30" fill="none" stroke="${ACCENT}" stroke-width="10"/>`;
    const cardL = rect(170, 300, 360, 400, { fill: "#181817" }) + circle(240, 370, 34, { fill: LINE, stroke: "none" }) + bar(300, 352, 170) + bar(300, 382, 110) + [0, 1, 2, 3].map((i) => bar(210, 460 + i * 48, 280 - i * 30)).join("");
    const cardR = rect(1070, 300, 360, 400, { fill: "#181817" }) + text(1110, 360, "FHIR · HL7", { size: 22, fill: BONE }) + [0, 1, 2, 3, 4].map((i) => bar(1110, 410 + i * 50, 240 - (i % 2) * 70, 14, i === 2 ? ACCENT : LINE)).join("");
    const links = `<path d="M530 500 H 620" stroke="${LINE}" stroke-width="2" stroke-dasharray="6 8"/><path d="M980 500 H 1070" stroke="${LINE}" stroke-width="2" stroke-dasharray="6 8"/>`;
    return frame(cardL + cardR + links + shield, "Stella · encrypted health data");
  },
  hiiboo: () => {
    const phone = rect(970, 150, 330, 660, { fill: "#181817", r: 44 }) + bar(1085, 176, 100, 12) + rect(995, 640, 280, 64, { r: 32 }) + circle(1240, 672, 20, { fill: ACCENT, stroke: "none" });
    const bubbles = rect(1000, 250, 210, 70, { fill: "#232321", stroke: "none", r: 24 }) + rect(1050, 340, 220, 110, { fill: ACCENT, stroke: "none", r: 24 }) + rect(1000, 470, 190, 70, { fill: "#232321", stroke: "none", r: 24 });
    const web = windowChrome(220, 210, 700, 520) + [0, 1, 2].map((i) => rect(260, 300 + i * 110, 300, 84, { r: 18 }) + bar(285, 325 + i * 110, 180) + bar(285, 352 + i * 110, 120)).join("") + rect(600, 300, 280, 310, { fill: "#1d1d1b", r: 20 }) + text(630, 350, "PROMPT WIZARD", { size: 18 }) + [0, 1, 2].map((i) => bar(630, 390 + i * 44, 200 - i * 40, 14, i === 0 ? ACCENT : LINE)).join("") + rect(260, 650, 620, 50, { r: 25 });
    return frame(web + phone + bubbles, "Hiiboo · AI assistant, web + mobile");
  },
  "cdc-visitor-kiosk": () => {
    const kiosk = rect(560, 140, 480, 640, { fill: "#181817", r: 30 }) + rect(600, 190, 400, 440, { fill: "#1f1f1d", r: 16 }) + rect(740, 800, 120, 60, { fill: LINE, stroke: "none", r: 8 }) + rect(640, 640, 320, 110, { r: 16 });
    const screen = text(640, 250, "WELCOME", { size: 26, fill: BONE }) + bar(640, 290, 260) + rect(640, 350, 320, 190, { r: 16, stroke: ACCENT }) + rect(670, 390, 120, 110, { fill: LINE, stroke: "none", r: 10 }) + [0, 1, 2].map((i) => bar(810, 400 + i * 34, 120 - i * 25)).join("") + rect(640, 560, 320, 50, { fill: ACCENT, stroke: "none", r: 25 });
    const card = `<g transform="rotate(-8 1240 520)">${rect(1140, 420, 260, 170, { fill: "#1d1d1b", r: 16 })}${rect(1165, 450, 70, 84, { fill: LINE, stroke: "none", r: 8 })}${bar(1255, 460, 110)}${bar(1255, 490, 80)}${bar(1255, 520, 100)}</g>` + `<path d="M1130 600 C 1060 680, 1000 690, 960 690" fill="none" stroke="${ACCENT}" stroke-width="3" stroke-dasharray="8 10"/>`;
    return frame(kiosk + screen + card, "CDC · self-service visitor kiosk");
  },
};

for (const [slug, render] of Object.entries(covers)) {
  const dir = path.join(process.cwd(), "public/work", slug);
  await mkdir(dir, { recursive: true });
  await writeFile(path.join(dir, "cover.svg"), render());
  console.log(`✓ public/work/${slug}/cover.svg`);
}
