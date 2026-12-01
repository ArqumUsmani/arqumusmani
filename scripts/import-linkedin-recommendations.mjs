#!/usr/bin/env node
// Imports LinkedIn recommendations into data/testimonials.json.
//
// 1. LinkedIn → Settings & Privacy → Data privacy → Get a copy of your data →
//    pick "Recommendations" (or the larger archive) → Request archive. LinkedIn
//    emails a download link, usually within minutes.
// 2. Unzip it and run:
//      node scripts/import-linkedin-recommendations.mjs path/to/Recommendations_Received.csv
//
// Only recommendations that are visible on your profile are imported, word for
// word. Hand-added fields (linkedin, relationship, featured, hidden) on people
// already in the file are kept. Re-run whenever you receive new ones.
import { readFile, writeFile } from "node:fs/promises";

const OUT = "data/testimonials.json";
const file = process.argv[2];
if (!file) {
  console.error("Usage: node scripts/import-linkedin-recommendations.mjs <Recommendations_Received.csv>");
  process.exit(1);
}

/** RFC 4180 CSV: quoted fields may hold commas, quotes ("") and newlines. */
function parseCsv(text) {
  const rows = [];
  let row = [], field = "", quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c === '"' && text[i + 1] === '"') { field += '"'; i++; }
      else if (c === '"') quoted = false;
      else field += c;
    } else if (c === '"') quoted = true;
    else if (c === ",") { row.push(field); field = ""; }
    else if (c === "\n" || c === "\r") {
      if (c === "\r" && text[i + 1] === "\n") i++;
      row.push(field); field = "";
      if (row.some((f) => f !== "")) rows.push(row);
      row = [];
    } else field += c;
  }
  row.push(field);
  if (row.some((f) => f !== "")) rows.push(row);
  return rows;
}

/** LinkedIn writes dates like "08/14/23, 10:24 AM"; ISO and others are tried too. */
function isoDate(value) {
  if (!value) return undefined;
  const us = /^(\d{1,2})\/(\d{1,2})\/(\d{2,4})/.exec(value.trim());
  if (us) {
    const y = us[3].length === 2 ? 2000 + Number(us[3]) : Number(us[3]);
    return `${y}-${us[1].padStart(2, "0")}-${us[2].padStart(2, "0")}`;
  }
  const d = new Date(value);
  return Number.isNaN(d.getTime()) ? undefined : d.toISOString().slice(0, 10);
}

const slug = (s) => s.toLowerCase().normalize("NFKD").replace(/[^\w\s-]/g, "").trim().replace(/[\s_]+/g, "-");

const [header, ...rows] = parseCsv((await readFile(file, "utf8")).replace(/^﻿/, ""));
const col = (name) => header.findIndex((h) => h.trim().toLowerCase() === name);
const C = {
  first: col("first name"),
  last: col("last name"),
  company: col("company"),
  title: col("job title"),
  text: col("text"),
  date: col("creation date"),
  status: col("status"),
};
if (C.text < 0 || C.first < 0) {
  console.error(`That doesn't look like Recommendations_Received.csv (columns: ${header.join(", ")}).`);
  process.exit(1);
}

let existing = [];
try {
  existing = JSON.parse(await readFile(OUT, "utf8"));
} catch {}
const byId = new Map(existing.map((t) => [t.id, t]));

const imported = [];
let skipped = 0;
for (let r of rows) {
  // A date written without quotes ("08/14/23, 10:24 AM") splits on its comma:
  // glue the extra fields back into the date column.
  if (r.length > header.length && C.date >= 0) {
    const extra = r.length - header.length;
    r = [...r.slice(0, C.date), r.slice(C.date, C.date + extra + 1).join(","), ...r.slice(C.date + extra + 1)];
  }
  const status = C.status >= 0 ? (r[C.status] ?? "").trim().toUpperCase() : "VISIBLE";
  const text = (r[C.text] ?? "").trim();
  const name = `${r[C.first] ?? ""} ${C.last >= 0 ? r[C.last] ?? "" : ""}`.trim();
  if (!text || !name || (status && status !== "VISIBLE")) {
    skipped++;
    continue;
  }
  const id = slug(name);
  const prev = byId.get(id) ?? {};
  imported.push({
    id,
    name,
    title: (r[C.title] ?? "").trim() || undefined,
    company: (r[C.company] ?? "").trim() || undefined,
    relationship: prev.relationship,
    date: isoDate(r[C.date]),
    text,
    linkedin: prev.linkedin,
    featured: prev.featured,
    hidden: prev.hidden,
  });
}

// Keep anyone added by hand who isn't in this export.
const ids = new Set(imported.map((t) => t.id));
const manual = existing.filter((t) => !ids.has(t.id));
const out = [...imported, ...manual].map((t) => Object.fromEntries(Object.entries(t).filter(([, v]) => v !== undefined)));

await writeFile(OUT, JSON.stringify(out, null, 2) + "\n");
console.log(`${imported.length} recommendation(s) imported, ${skipped} skipped (hidden or empty), ${manual.length} kept from before → ${OUT}`);
