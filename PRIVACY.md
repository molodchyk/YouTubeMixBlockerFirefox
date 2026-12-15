# Privacy Policy

YouTube Mix Blocker does not collect, transmit, sell, or share personal data or browsing data.

The extension runs on `www.youtube.com` and `m.youtube.com`. It processes Mix recommendations, watch links, and optional browsing-image and autoplay controls locally in Firefox. It has no access to the native YouTube app.

## Permissions

- `activeTab` - used only when the user opens the extension popup for the current YouTube tab, so the popup can show page-specific counters and status.
- `storage` - used to save local extension settings, counters, and current-tab Mix blocking details used by the popup.
- `https://www.youtube.com/*` and `https://m.youtube.com/*` allow the extension to identify and hide Mix cards, clean watch links and apply your display preferences on the desktop and mobile sites. When you change the badge setting, the extension updates its badge on open YouTube tabs.

Firefox lets you control site access. The popup names the site for which you can grant permission. If Firefox hides the tab address, you can still grant access to `m.youtube.com` under **Settings** in the popup. The extension requests access only when you choose **Allow access**. Reloading the tab is a separate action.

## Stored Data

The extension remembers your most recent custom combination of blocking rules locally so that you can return to it after trying a preset. The image preview in settings is a built-in illustration.

Settings and counters are stored in local browser extension storage. Current-tab blocking details, such as the blocked Mix list ID, video ID, YouTube page title, and YouTube URL, may be kept in browser-managed session extension storage so the popup can show what was hidden on the current page.

This data stays on the user's device and is used only to provide the extension's features. The popup lets the user copy a current-page report to the clipboard. The Gmail and Outlook links open a feedback template. The user can choose what to include and whether to send it.

## Uninstall Feedback

If the extension is uninstalled, Firefox may open an optional feedback page at `https://molodchyk.com/youtube-mix-blocker/uninstall/`. The uninstall URL includes only the extension source (`firefox`), extension version, and browser UI language so feedback can be grouped correctly. The extension does not send browsing history, settings, counters, blocked Mix details, or page URLs to that feedback page.

## Network Behavior

During normal use, YouTube Mix Blocker does not make network requests. It does not use analytics, ads, tracking, remote code, or content scripts on non-YouTube sites.
