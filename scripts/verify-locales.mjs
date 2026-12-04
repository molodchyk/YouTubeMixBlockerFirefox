// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2023-2026 Oleksandr Molodchyk

import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { firefoxLocales } from "../src/platform/firefox/locales.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");

const failures = [];
const englishLocales = new Set(["en", "en_AU", "en_GB", "en_US"]);
const brandMessages = new Set(["appName", "popupTitle"]);
// These localized labels share their spelling with the English labels.
const sharedLabels = {
  popupThemeSystem: new Set(["da", "de", "no", "sv"]),
  blockingModeStrict: new Set(["fr", "ro"]),
  blockingPauseManual: new Set(["no"])
};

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

function getPlaceholderReferences(message) {
  const names = new Set();
  for (const [, name] of message.matchAll(/\$\$|\$([a-z0-9_@]+)\$/gi)) {
    if (name) names.add(name.toLowerCase());
  }
  return [...names].sort();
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
    if (messages.appLocale?.message !== locale.replaceAll("_", "-")) {
      fail(`Firefox ${locale}.appLocale does not match the catalog language`);
    }

    for (const key of baseKeys) {
      if (!messages[key]) continue;

      const placeholders = getPlaceholderNames(messages[key]);
      assertSameSet(`Firefox ${locale}.${key} placeholders`, placeholders, basePlaceholders[key]);

      const label = `Firefox ${locale}.${key}`;
      for (const name of basePlaceholders[key]) {
        if (messages[key].placeholders?.[name]?.content !== base[key].placeholders[name].content) {
          fail(`${label} has an invalid ${name} substitution`);
        }
      }

      const value = messages[key].message;
      if (typeof value !== "string" || value.trim() === "") {
        fail(`${label} has an empty message`);
        continue;
      }
      if (
        !englishLocales.has(locale) &&
        !brandMessages.has(key) &&
        !sharedLabels[key]?.has(locale) &&
        value.trim() === base[key].message.trim()
      ) {
        fail(`${label} still uses the English message`);
      }
      assertSameSet(
        `${label} placeholder references`,
        getPlaceholderReferences(value),
        basePlaceholders[key].map(name => name.toLowerCase())
      );
    }
  }
}

const localeDirectory = path.join(root, "src/_locales");
assertSameSet("Firefox runtime locales", listDirectories(localeDirectory), firefoxLocales);
verifyMessages(localeDirectory, firefoxLocales);

if (failures.length > 0) {
  console.error(failures.map(message => "- " + message).join("\n"));
  process.exit(1);
}

console.log("Locale verification passed for " + firefoxLocales.length + " Firefox locales.");
