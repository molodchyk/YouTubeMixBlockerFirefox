// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2023-2026 Oleksandr Molodchyk

const FEEDBACK_URL = "https://molodchyk.com/youtube-mix-blocker/uninstall/";

export async function configureUninstallFeedback() {
  if (!browser.runtime.setUninstallURL) return;
  const url = new URL(FEEDBACK_URL);
  url.searchParams.set("source", "firefox");
  url.searchParams.set("version", browser.runtime.getManifest().version);
  url.searchParams.set("lang", browser.i18n.getUILanguage());

  await browser.runtime.setUninstallURL(url.toString());
}
