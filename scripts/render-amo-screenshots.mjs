// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2023-2026 Oleksandr Molodchyk

import { copyFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const source = path.resolve(root, "..", "YoutubeMixBlocker", "store-listing", "chrome-web-store", "media", "screenshots", "en");
const output = path.join(root, "store-listing", "firefox-add-ons", "media", "screenshots");
const args = process.argv.slice(2);
const popupOnly = args.includes("--skip-shared-copies");
if (args.some(arg => arg !== "--skip-shared-copies")) throw new Error("Unknown screenshot option");

const popup = "02-popup-current-page-counters-1280x800.png";
const files = popupOnly ? [popup] : [
  "01-hide-youtube-mix-cards-1280x800.png",
  popup,
  "03-mix-badge-example-1280x800.png"
];

await mkdir(output, { recursive: true });
for (const file of files) {
  await copyFile(path.join(source, file), path.join(output, file));
  console.log(`Updated ${file}`);
}
