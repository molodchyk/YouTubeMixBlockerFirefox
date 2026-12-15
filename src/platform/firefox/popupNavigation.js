// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2023-2026 Oleksandr Molodchyk

import { parseYouTubePage } from "../../shared/youtubeSites.js";

// Firefox for Android displays the popup in a separate overlay. An ordinary
// target="_blank" navigation can be ignored there, and opening options alone
// can leave the destination covered by the popup.
export async function connectPopupNavigation({
  panel, showAddress, api = browser, close = () => window.close()
}) {
  const platform = await api.runtime.getPlatformInfo().catch(() => null);
  if (platform?.os !== "android") return;

  let opening = false;
  panel.addEventListener("click", async event => {
    if (event.defaultPrevented || event.button !== 0 ||
        event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const link = event.target.closest("a#quickVideo[href], a.page-item-open[href]");
    if (!link || link.hidden) return;
    event.preventDefault();
    const page = parseYouTubePage(link.href);
    if (opening || page?.protocol !== "https:" || page.pathname !== "/watch" ||
        !/^\?v=[a-zA-Z0-9_-]{11}(?:&t=[0-9hms]{1,20})?$/.test(page.search) || page.hash) return;
    opening = true;
    try {
      await api.tabs.create({ active: true, url: page.href });
    } catch {
      // Keep the address copyable and leave the original page untouched.
      showAddress(page.href);
      return;
    } finally {
      opening = false;
    }
    close();
  });

  return close;
}
