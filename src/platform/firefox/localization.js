// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2023-2026 Oleksandr Molodchyk

import { firefoxLocales } from "./locales.js";

const localeKey = value => value.replaceAll("_", "-").toLowerCase();
const folders = new Map(firefoxLocales.map(folder => [localeKey(folder), folder]));
let catalog;

function findCatalogFolder(languageTag) {
  let locale;
  try {
    locale = new Intl.Locale(localeKey(languageTag));
  } catch {
    return null;
  }

  const language = ["nb", "nn"].includes(locale.language) ? "no" : locale.language;
  const direct = folders.get(localeKey(locale.baseName)) ||
    folders.get(localeKey(`${language}-${locale.region}`)) ||
    folders.get(language);
  if (direct) return direct;

  const likely = new Intl.Locale(language, { script: locale.maximize().script }).maximize();
  return folders.get(localeKey(`${language}-${likely.region}`)) || "en";
}

export async function initializeLocalization() {
  catalog = undefined;
  const folder = findCatalogFolder(browser.i18n.getUILanguage?.() || "en");
  const nativeLocale = browser.i18n.getMessage("appLocale");
  if (!folder || localeKey(folder) === localeKey(nativeLocale)) return;

  // Firefox can retain the startup message catalog after its interface language changes.
  try {
    const response = await fetch(browser.runtime.getURL(`_locales/${folder}/messages.json`));
    if (response.ok) {
      const current = await response.json();
      if (localeKey(current.appLocale.message) === localeKey(folder)) catalog = current;
    }
  } catch {
    // Keep Firefox's available messages if the packaged catalog cannot be read.
  }
}

function formatMessage({ message, placeholders }, substitutions) {
  const values = Array.isArray(substitutions) ? substitutions : [substitutions];
  const replacePositions = text => text.replace(/\$(\$+|[1-9]\d*)/g, (_match, slot) => (
    slot.startsWith("$") ? slot : String(values[Number(slot) - 1] ?? "")
  ));

  return message.replace(/\$([a-z_][a-z0-9_]*)\$|(\$\$+|\$[1-9]\d*)/gi, (match, name) => {
    if (!name) return replacePositions(match);
    const placeholder = Object.entries(placeholders || {})
      .find(([key]) => key.toLowerCase() === name.toLowerCase())?.[1];
    return replacePositions(placeholder?.content || "");
  });
}

export function getMessage(key, fallback = "", substitutions) {
  const entry = catalog?.[key];
  if (entry?.message) return formatMessage(entry, substitutions);
  return browser.i18n.getMessage(key, substitutions) || fallback || key;
}

export function getUiLanguage() {
  return getMessage("appLocale", browser.i18n.getUILanguage?.() || "en");
}
