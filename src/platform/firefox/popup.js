// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2023-2026 Oleksandr Molodchyk

export async function getActiveTab() {
  const [active] = await browser.tabs.query({ active: true, currentWindow: true });
  const popupTab = await browser.tabs.getCurrent();
  if (!popupTab || popupTab.id !== active?.id) return active || null;

  // When Firefox renders the action as a tab, use the page that opened it.
  const siblings = (await browser.tabs.query({ windowId: popupTab.windowId }))
    .filter(tab => tab.id !== popupTab.id);
  return siblings.find(tab => tab.id === popupTab.openerTabId) ||
    siblings.sort((first, second) => (second.lastAccessed || 0) - (first.lastAccessed || 0))[0] || null;
}

export function sendPopupMessage(message) {
  return browser.runtime.sendMessage(message);
}

export function getManifest() {
  return browser.runtime.getManifest();
}

export function getMessage(key, fallback = "", substitutions) {
  return browser.i18n.getMessage(key, substitutions) || fallback || key;
}

export function getUiLanguage() {
  // The chosen extension catalog can differ from the language of the browser UI.
  return getMessage("appLocale", browser.i18n.getUILanguage?.() || "en");
}

export function isSupportedYouTubeTab(tab) {
  try {
    const url = new URL(tab?.url || "");
    return ["http:", "https:"].includes(url.protocol) &&
      url.hostname === "www.youtube.com";
  } catch (_error) {
    return false;
  }
}

export function connectLiveStats(tabId, onMessage) {
  if (!Number.isInteger(tabId)) return null;

  const port = browser.runtime.connect({ name: "popup-live" });
  port.onMessage.addListener(message => {
    if (message?.type === "stats-changed" && message.tabId === tabId) {
      onMessage(message);
    }
  });
  port.postMessage({ type: "subscribe-stats", tabId });
  return port;
}
