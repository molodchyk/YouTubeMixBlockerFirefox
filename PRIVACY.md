# Privacy Policy

YouTube Mix Blocker does not collect, transmit, sell, or share personal data or browsing data.

The extension runs on `www.youtube.com`. It processes Mix recommendations, watch links, and optional browsing-image and autoplay controls locally in the user's browser.

## Permissions

- `activeTab` - used only when the user opens the extension popup for the current YouTube tab, so the popup can show page-specific counters and status.
- `storage` - used to save local extension settings, counters, and current-tab Mix blocking details used by the popup.
- `https://www.youtube.com/*` - used to recognize Mix recommendations and clean watch links on YouTube. When you change the badge setting, the extension updates its badge on open YouTube tabs.

## Stored Data

The extension remembers your most recent custom combination of blocking rules locally so that you can return to it after trying a preset. The image preview in settings is a built-in illustration.

Settings and counters are stored in local browser extension storage. Current-tab blocking details, such as the blocked Mix list ID, video ID, YouTube page title, and YouTube URL, may be kept in browser-managed session extension storage so the popup can show what was hidden on the current page.

This data stays on the user's device and is used only to provide the extension's features. The popup lets the user copy a current-page report to the clipboard. The Gmail and Outlook links open a feedback template. The user can choose what to include and whether to send it.

## Uninstall Feedback

If the extension is uninstalled, Firefox may open an optional feedback page at `https://molodchyk.com/youtube-mix-blocker/uninstall/`. The uninstall URL includes only the extension source (`firefox`), extension version, and browser UI language so feedback can be grouped correctly. The extension does not send browsing history, settings, counters, blocked Mix details, or page URLs to that feedback page.

## Network Behavior

During normal use, YouTube Mix Blocker does not make network requests. It does not use analytics, ads, tracking, remote code, or content scripts on non-YouTube sites.
