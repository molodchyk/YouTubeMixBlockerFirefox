// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2023-2026 Oleksandr Molodchyk

import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const screenshotsDirectory = path.join(root, "store-listing/firefox-add-ons/media/screenshots");
const captionsPath = path.join(screenshotsDirectory, "captions.json");
const englishCaptionsPath = path.join(screenshotsDirectory, "captions.en-US.json");
const amoSupportedLocales = [
  "cs", "de", "dsb", "el", "en-CA", "en-GB", "en-US", "es-AR", "es-CL", "es-ES", "es-MX",
  "fi", "fr", "fur", "fy-NL", "he", "hr", "hsb", "hu", "ia", "it", "ja", "ka", "kab", "ko",
  "nb-NO", "nl", "nn-NO", "pl", "pt-BR", "pt-PT", "ro", "ru", "sk", "sl", "sq", "sr",
  "sv-SE", "tr", "uk", "vi", "zh-CN", "zh-TW"
];
const expectedScreenshots = [
  "01-hide-youtube-mix-cards-1280x800.png",
  "02-popup-current-page-counters-1280x800.png",
  "03-mix-badge-example-1280x800.png"
];

function fail(message) {
  console.error(message);
  process.exit(1);
}

function assertSameSet(label, actual, expected) {
  const sortedActual = [...actual].sort();
  const sortedExpected = [...expected].sort();
  const extra = sortedActual.filter(item => !sortedExpected.includes(item));
  const missing = sortedExpected.filter(item => !sortedActual.includes(item));

  if (missing.length > 0 || extra.length > 0) {
    fail(`${label} mismatch. Missing: ${missing.join(", ") || "none"}. Extra: ${extra.join(", ") || "none"}.`);
  }
}

function assertCaption(label, value) {
  if (typeof value !== "string" || value.trim() === "") {
    fail(`${label} must be a non-empty string.`);
  }

  if (value.length > 250) {
    fail(`${label} is ${value.length} characters; keep screenshot captions at or below 250 characters.`);
  }
}

const captionSource = JSON.parse(await readFile(captionsPath, "utf8"));
const englishCaptionSource = JSON.parse(await readFile(englishCaptionsPath, "utf8"));

assertSameSet("AMO screenshot caption locales", captionSource.locales || [], amoSupportedLocales);
assertSameSet("AMO screenshot caption files", (captionSource.screenshots || []).map(item => item.fileName), expectedScreenshots);
assertSameSet("English screenshot caption files", Object.keys(englishCaptionSource), expectedScreenshots);

const positions = [];

for (const screenshot of captionSource.screenshots || []) {
  const image = await readFile(path.join(screenshotsDirectory, screenshot.fileName));
  if (
    image.length < 24 ||
    image.subarray(0, 8).toString("hex") !== "89504e470d0a1a0a" ||
    image.readUInt32BE(16) !== 1280 ||
    image.readUInt32BE(20) !== 800
  ) {
    fail(`${screenshot.fileName} must be a 1280 × 800 PNG.`);
  }

  if (!Number.isInteger(screenshot.position) || screenshot.position < 0) {
    fail(`${screenshot.fileName} must declare a zero-based AMO preview position.`);
  }

  positions.push(screenshot.position);

  const englishSource = englishCaptionSource[screenshot.fileName];
  if (!englishSource) {
    fail(`${screenshot.fileName} is missing from captions.en-US.json.`);
  }

  if (englishSource.position !== screenshot.position) {
    fail(`${screenshot.fileName} position mismatch between captions.json and captions.en-US.json.`);
  }

  assertSameSet(`${screenshot.fileName} caption locales`, Object.keys(screenshot.captions || {}), amoSupportedLocales);

  for (const [locale, caption] of Object.entries(screenshot.captions || {})) {
    assertCaption(`${screenshot.fileName} ${locale}`, caption);
  }

  if (screenshot.captions["en-US"] !== englishSource.caption) {
    fail(`${screenshot.fileName} en-US caption must match captions.en-US.json.`);
  }
}

assertSameSet("AMO screenshot caption positions", positions, expectedScreenshots.map((_, index) => index));

console.log(`Verified AMO screenshot captions: ${expectedScreenshots.length} screenshots, ${amoSupportedLocales.length} locales.`);
