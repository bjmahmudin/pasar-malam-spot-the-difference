// Pasar Malam — Cari Perbedaannya
// Run with Node 22.18+:  node main.ts
// Writes a ready-to-open copy of the static game to out/index.html.

import { copyFileSync, existsSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(fileURLToPath(import.meta.url));
const source = join(root, "game", "index.html");
const outDir = join(root, "out");
const target = join(outDir, "index.html");

if (!existsSync(source)) {
  console.error(`Game file not found: ${source}`);
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
copyFileSync(source, target);
console.log(`Wrote ${target}`);
console.log("Open it in a desktop browser to play. The game runs fully offline.");
