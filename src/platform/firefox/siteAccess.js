// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2023-2026 Oleksandr Molodchyk

import { MOBILE_ORIGIN, parseYouTubePage } from "../../shared/youtubeSites.js";

function requestedSite(tab) {
  const page = parseYouTubePage(tab?.url);
  if (!Number.isInteger(tab?.id) || page?.protocol !== "https:") return null;
  return { origins: [page.origin + "/*"] };
}

const mobileAccess = { origins: [MOBILE_ORIGIN + "/*"] };

export async function checkSiteAccess(tab, mobileSetting = false) {
  const site = mobileSetting ? mobileAccess : requestedSite(tab);
  if (!site || !browser.permissions?.contains) return null;
  try {
    return await browser.permissions.contains(site);
  } catch {
    // An unsupported permission check must not disable the existing popup.
    return null;
  }
}

export async function pageSessionMatches(tab, sessionId) {
  if (!requestedSite(tab) || !sessionId) return false;
  try {
    const reply = await browser.tabs.sendMessage(
      tab.id, { type: "get-page-session" }, { frameId: 0 }
    );
    return reply?.sessionId === sessionId;
  } catch {
    return false;
  }
}

// Firefox requires a direct user gesture. Never prompt on install or when
// the popup opens, and never request both sites to fix one missing grant.
export function requestSiteAccess(tab, mobileSetting = false) {
  const site = mobileSetting ? mobileAccess : requestedSite(tab);
  return site && browser.permissions?.request ? browser.permissions.request(site) : false;
}

export async function readGrantedMobileTab(tab) {
  const current = await browser.tabs.get(tab.id);
  return parseYouTubePage(current?.url)?.origin === MOBILE_ORIGIN ? current : null;
}

export async function reloadYouTubeTab(tab) {
  if (!requestedSite(tab)) return false;
  const current = await browser.tabs.get(tab.id);
  if (!current || current.url !== tab.url || current.status === "loading") return false;
  await browser.tabs.reload(tab.id);
  return true;
}
