// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2023-2026 Oleksandr Molodchyk

import assert from "node:assert/strict";
import { beforeEach, test } from "node:test";
import { getMessage, getUiLanguage, initializeLocalization } from "./localization.js";

let uiLanguage;
let nativeLocale;
const origin = "moz-extension://fixture/";

beforeEach(() => {
  uiLanguage = "en-GB";
  nativeLocale = "en-GB";
  globalThis.browser = {
    i18n: {
      getUILanguage: () => uiLanguage,
      getMessage: key => ({ appLocale: nativeLocale, blockingSettingsTitle: "Blocking settings" })[key] || ""
    },
    runtime: { getURL: name => origin + name }
  };
});

test("keeps Firefox's native catalog when the language is already current", async t => {
  const fetch = t.mock.method(globalThis, "fetch", async () => {});
  await initializeLocalization();
  assert.equal(fetch.mock.callCount(), 0);
  assert.equal(getUiLanguage(), "en-GB");
  assert.equal(getMessage("blockingSettingsTitle"), "Blocking settings");
});

test("uses the current Russian catalog and expands placeholders after a language switch", async t => {
  uiLanguage = "ru";
  t.mock.method(globalThis, "fetch", async url => {
    assert.equal(url, origin + "_locales/ru/messages.json");
    return {
      ok: true,
      json: async () => ({
        appLocale: { message: "ru" },
        blockingSettingsTitle: { message: "Настройки блокировки" },
        feedbackSubject: {
          message: "Отзыв о $EXTENSION_NAME$",
          placeholders: { extension_name: { content: "$1" } }
        }
      })
    };
  });
  await initializeLocalization();
  assert.equal(getUiLanguage(), "ru");
  assert.equal(getMessage("blockingSettingsTitle"), "Настройки блокировки");
  assert.equal(getMessage("feedbackSubject", "", ["YouTube Mix Blocker"]), "Отзыв о YouTube Mix Blocker");
  assert.equal(getMessage("missing", "Fallback"), "Fallback");
});

test("resolves regional and script variants to the packaged locale names", async t => {
  const fetch = t.mock.method(globalThis, "fetch", async () => ({ ok: false }));
  for (const [language, folder] of [
    ["ru-RU", "ru"], ["en-AU", "en_AU"], ["nb-NO", "no"], ["zh-Hant-HK", "zh_TW"]
  ]) {
    uiLanguage = language;
    await initializeLocalization();
    assert.equal(fetch.mock.calls.at(-1).arguments[0], origin + `_locales/${folder}/messages.json`);
  }
  assert.equal(getMessage("blockingSettingsTitle"), "Blocking settings");
});
