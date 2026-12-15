// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2023-2026 Oleksandr Molodchyk

import { parseYouTubePage } from "../../shared/youtubeSites.js";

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

export function isSupportedYouTubeTab(tab) {
  return Boolean(parseYouTubePage(tab?.url));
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
