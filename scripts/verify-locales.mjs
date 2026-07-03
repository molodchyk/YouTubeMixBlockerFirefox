// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2023-2026 Oleksandr Molodchyk

import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");

const firefoxLocales = [
  "ar", "bg", "bn", "ca", "cs", "da", "de", "el", "en", "es", "es_419", "et", "fi", "fil", "fr",
  "gu", "he", "hi", "hr", "hu", "id", "it", "ja", "kn", "ko", "lt", "lv", "ml", "mr", "ms", "nl",
  "no", "pl", "pt_BR", "pt_PT", "ro", "ru", "sk", "sl", "sr", "sv", "sw", "ta", "te", "th", "tr",
  "uk", "vi", "zh_CN", "zh_TW"
];
const translatedPopupKeys = [
  "popupStatus",
  "popupCurrentPage",
  "popupAllTime",
  "popupAllTimeByArea",
  "popupMixCardsBlocked",
  "popupMixUrlsCleaned",
  "popupThisPage",
  "popupBlockedPlacements",
  "popupPageEvidence",
  "popupUniqueMixLists",
  "popupRecommendations",
  "popupSearchResults",
  "popupWatchSidebar",
  "popupEndScreen",
  "popupShowBadge",
  "popupTheme",
  "popupThemeLight",
  "popupThemeDark",
  "popupShowDetails",
  "popupResetCounters",
  "popupCopyPageLog",
  "popupCopied",
  "popupCopyFailed",
  "popupResetConfirm",
  "popupStatsUnavailable"
];

const failures = [];

function fail(message) {
  failures.push(message);
}

function listDirectories(directory) {
  if (!existsSync(directory)) return [];

  return readdirSync(directory)
    .filter(name => statSync(path.join(directory, name)).isDirectory())
    .sort();
}

function parseJSON(filePath) {
  try {
    return JSON.parse(readFileSync(filePath, "utf8"));
  } catch (error) {
    fail(`${filePath}: ${error.message}`);
    return null;
  }
}

function assertSameSet(label, actual, expected) {
  const extra = actual.filter(item => !expected.includes(item));
  const missing = expected.filter(item => !actual.includes(item));

  if (missing.length > 0) fail(`${label} missing: ${missing.join(", ")}`);
  if (extra.length > 0) fail(`${label} extra: ${extra.join(", ")}`);
}

function getPlaceholderNames(message) {
  return Object.keys(message.placeholders || {}).sort();
}

function verifyMessages(localeDirectory, expectedLocales) {
  const base = parseJSON(path.join(localeDirectory, "en/messages.json"));
  if (!base) return;

  const baseKeys = Object.keys(base).sort();
  const basePlaceholders = Object.fromEntries(
    baseKeys.map(key => [key, getPlaceholderNames(base[key])])
  );

  for (const locale of expectedLocales) {
    const filePath = path.join(localeDirectory, locale, "messages.json");
    const messages = parseJSON(filePath);
    if (!messages) continue;

    const keys = Object.keys(messages).sort();
    assertSameSet(`Firefox ${locale} message keys`, keys, baseKeys);

    for (const key of baseKeys) {
      if (!messages[key]) continue;

      const placeholders = getPlaceholderNames(messages[key]);
      assertSameSet(`Firefox ${locale}.${key} placeholders`, placeholders, basePlaceholders[key]);

      if (typeof messages[key].message !== "string" || messages[key].message.trim() === "") {
        fail(`Firefox ${locale}.${key} has an empty message`);
      }
    }

    if (locale !== "en") {
      for (const key of translatedPopupKeys) {
        if (messages[key]?.message === base[key]?.message) {
          fail(`Firefox ${locale}.${key} still matches the English popup string: ${base[key].message}`);
        }
      }
    }
  }
}

const localeDirectory = path.join(root, "src/_locales");

if (existsSync(path.join(root, "src/chrome"))) {
  fail("src/chrome must not exist in the Firefox-only project.");
}

if (existsSync(path.join(root, "src/firefox"))) {
  fail("src/firefox must not exist in the Firefox-only project; use src/_locales directly.");
}

assertSameSet("Firefox runtime locales", listDirectories(localeDirectory), firefoxLocales);

for (const locale of listDirectories(localeDirectory)) {
  if (locale.includes("-")) {
    fail(`_locales folder must use underscores, not hyphens: ${locale}`);
  }
}

verifyMessages(localeDirectory, firefoxLocales);

if (failures.length > 0) {
  console.error(failures.map(message => `- ${message}`).join("\n"));
  process.exit(1);
}

console.log(`Locale verification passed for ${firefoxLocales.length} Firefox locales.`);
