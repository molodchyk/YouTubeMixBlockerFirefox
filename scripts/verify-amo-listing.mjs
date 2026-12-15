// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2023-2026 Oleksandr Molodchyk

import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const listingRoot = path.join(root, "store-listing/firefox-add-ons/amo-listing");
const generatedPayloadPath = path.join(root, "store-listing/firefox-add-ons/amo-listing.generated.json");
const fieldsPath = path.join(root, "store-listing/firefox-add-ons/amo-listing-fields.md");
const failures = [];
const payload = readJSON(generatedPayloadPath);

function verifyGeneratedValue(field, locale, value) {
  // The verifier runs in working trees with both CRLF and LF checkouts.
  const normalize = text => typeof text === "string" ? text.trim().replace(/\r\n?/g, "\n") : null;
  if (payload && normalize(value) !== normalize(payload[field]?.[locale])) {
    fail(`Generated ${field} differs for ${locale}. Review the edits and run npm run amo:listing:build to regenerate.`);
  }
}

const amoLocales = [
  "ar", "bg", "bn", "ca", "cs", "da", "de", "dsb", "el", "en-CA", "en-GB", "en-US", "es-419",
  "es-AR", "es-CL", "es-ES", "es-MX", "et", "fi", "fil", "fr", "fur", "fy-NL", "gu", "he", "hi",
  "hr", "hsb", "hu", "ia", "id", "it", "ja", "ka", "kab", "kn", "ko", "lt", "lv", "ml", "mr",
  "ms", "nb-NO", "nl", "nn-NO", "pl", "pt-BR", "pt-PT", "ro", "ru", "sk", "sl", "sq", "sr",
  "sv-SE", "sw", "ta", "te", "th", "tr", "uk", "vi", "zh-CN", "zh-TW"
];

function fail(message) {
  failures.push(message);
}

function listDirectories(directory) {
  if (!existsSync(directory)) return [];

  return readdirSync(directory)
    .filter(name => statSync(path.join(directory, name)).isDirectory())
    .sort();
}

function assertSameSet(label, actual, expected) {
  const extra = actual.filter(item => !expected.includes(item));
  const missing = expected.filter(item => !actual.includes(item));

  if (missing.length > 0) fail(`${label} missing: ${missing.join(", ")}`);
  if (extra.length > 0) fail(`${label} extra: ${extra.join(", ")}`);
}

function readText(filePath) {
  return readFileSync(filePath, "utf8");
}

function readJSON(filePath) {
  try {
    return JSON.parse(readText(filePath));
  } catch (error) {
    fail(`${path.relative(root, filePath)}: ${error.message}`);
    return null;
  }
}

function verifyDescription(locale, description) {
  const headings = description.match(/^\*\*.+\*\*$/gm) || [];
  const bullets = description.match(/^- /gm) || [];

  if (headings.length !== 3) {
    fail(`${locale}/description.md must contain exactly three bold Markdown headings`);
  }

  if (bullets.length !== 6) {
    fail(`${locale}/description.md must contain exactly six feature bullets`);
  }

  for (const expected of [
    "GPL-3.0",
    "https://github.com/molodchyk/YouTubeMixBlockerFirefox"
  ]) {
    if (!description.includes(expected)) {
      fail(`${locale}/description.md must include ${expected}`);
    }
  }

  for (const forbidden of [
    "ZXAPPZX",
    "ZXGPLZX",
    "ZXLINKZX",
    "YouTubeMixBlockerFirefoxFirefox",
    "https://github.com/molodchyk/YouTubeMixBlocker)"
  ]) {
    if (description.includes(forbidden)) {
      fail(`${locale}/description.md must not include ${forbidden}`);
    }
  }
}

function extractFieldsDescription() {
  const fields = readText(fieldsPath);
  const match = fields.match(/Description:\r?\n\r?\n```markdown\r?\n([\s\S]*?)\r?\n```/);

  if (!match) {
    fail("amo-listing-fields.md must contain a Description markdown block");
    return "";
  }

  return match[1].trim();
}

assertSameSet("AMO listing locales", listDirectories(listingRoot), amoLocales);

for (const locale of amoLocales) {
  const localeDirectory = path.join(listingRoot, locale);
  const metadataPath = path.join(localeDirectory, "metadata.json");
  const descriptionPath = path.join(localeDirectory, "description.md");

  if (!existsSync(metadataPath)) {
    fail(`${locale}/metadata.json is required`);
    continue;
  }

  if (!existsSync(descriptionPath)) {
    fail(`${locale}/description.md is required`);
    continue;
  }

  const metadata = readJSON(metadataPath);
  if (metadata) {
    verifyGeneratedValue("name", locale, metadata.name);
    verifyGeneratedValue("summary", locale, metadata.summary);
    if (metadata.name !== "YouTube Mix Blocker") {
      fail(`${locale}/metadata.json name must remain YouTube Mix Blocker`);
    }

    if (typeof metadata.summary !== "string" || metadata.summary.trim() === "") {
      fail(`${locale}/metadata.json summary must be non-empty`);
    }
  }

  const description = readText(descriptionPath);
  verifyDescription(locale, description);
  verifyGeneratedValue("description", locale, description);
}

const englishDescription = readText(path.join(listingRoot, "en-US/description.md")).trim();
const fieldsDescription = extractFieldsDescription();
if (fieldsDescription !== "" && fieldsDescription !== englishDescription) {
  fail("amo-listing-fields.md Description block must match amo-listing/en-US/description.md");
}

if (payload) {
  for (const field of ["name", "summary", "description"]) {
    const locales = Object.keys(payload[field] || {}).sort();
    assertSameSet(`Generated AMO ${field} locales`, locales, amoLocales);
  }
}

if (failures.length > 0) {
  console.error(failures.map(message => `- ${message}`).join("\n"));
  process.exit(1);
}

console.log(`AMO listing verification passed for ${amoLocales.length} locales.`);
