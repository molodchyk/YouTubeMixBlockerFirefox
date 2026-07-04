# Firefox Add-ons Reviewer Notes

YouTube Mix Blocker runs only on `https://www.youtube.com/*`. It removes YouTube Mix cards from YouTube home, search, watch-sidebar, and end-screen surfaces, and removes Mix playlist parameters from YouTube watch URLs.

## Permissions

- `storage`: stores local-only settings and counters for the popup.
- `activeTab`: lets the popup read the current active tab id so it can show the current-page counter.
- `host_permissions` for `https://www.youtube.com/*`: lets the content script run on YouTube pages only.

## Privacy

The extension does not collect, transmit, sell, or share personal data or browsing data. It has no analytics, tracking, or remote code. During normal use it does not make external server calls. The Firefox manifest declares `browser_specific_settings.gecko.data_collection_permissions.required` as `["none"]`.

If the extension is uninstalled, Firefox may open the optional feedback page at `https://molodchyk.com/youtube-mix-blocker/uninstall/` with `source=firefox`, extension version, and browser UI language query parameters. No browsing history, settings, counters, blocked Mix details, or page URLs are sent to that feedback page.

## Testing

1. Install the submitted package temporarily in Firefox.
2. Open YouTube home, search results, or a watch page with YouTube Mix recommendations.
3. Confirm Mix cards with URLs containing `list=RD...` are removed while regular video cards remain.
4. On a watch page, let the video reach the end screen and confirm Mix suggestions in the player wall are hidden.
5. Open a Mix watch URL such as `https://www.youtube.com/watch?v=VIDEO_ID&list=RD...&start_radio=1`.
6. Confirm the URL is cleaned to a regular watch URL without `list` or `start_radio`.
7. Open the extension popup on YouTube and confirm current-page counters, all-time totals, area breakdown, settings, and the page log copy action render and remain local.
8. Open the extension popup on a non-YouTube page and confirm the current-page counter panel is hidden while all-time totals and settings remain visible.

## Build

Install dependencies with `npm install`, then run:

```powershell
npm run package
```

The Firefox package is generated at `artifacts/youtube-mix-blocker-firefox-1.5.2.1.zip`.

If AMO requests source code, upload `artifacts/source/youtube-mix-blocker-firefox-1.5.2.1-source.zip`.
