// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2023-2026 Oleksandr Molodchyk

export const FIREFOX_ADDON_ID = "youtube-mix-blocker@molodchyk.dev";

export function createFirefoxPolicy(blockingPolicy) {
  return {
    policies: {
      ExtensionSettings: {
        [FIREFOX_ADDON_ID]: {
          installation_mode: "force_installed",
          install_url: `https://addons.mozilla.org/firefox/downloads/latest/${FIREFOX_ADDON_ID}/latest.xpi`
        }
      },
      "3rdparty": { Extensions: { [FIREFOX_ADDON_ID]: blockingPolicy } }
    }
  };
}

export async function getForceInstalledState() {
  const info = await browser.management.getSelf();
  return info.installType === "admin" && info.mayDisable === false;
}

export async function getManagedBlockingPolicy() {
  try {
    return await browser.storage.managed.get(["lockBlockingSettings", "blockingRules"]);
  } catch (error) {
    // ExtensionSettings can force-install the add-on without any 3rdparty values.
    if (error?.message === "Managed storage manifest not found") return {};
    throw error;
  }
}
