# AMO Submission Notes

Use this file when submitting YouTube Mix Blocker to Firefox Add-ons.

## Version 1.5.2 Fields

Upload package:

```text
artifacts/youtube-mix-blocker-firefox-1.5.2.zip
```

Upload source code:

```text
artifacts/source/youtube-mix-blocker-firefox-1.5.2-source.zip
```

Version:

```text
1.5.2
```

Release Notes:

```text
- Adds blocking for YouTube Mix suggestions shown in the end-of-video player wall.
- Redesigns the popup with current-page counts, all-time totals, per-area breakdowns, and a local page log copy action.
- Localizes the new popup labels across all 50 packaged Firefox runtime UI locales.
- Adds an optional Firefox-tagged uninstall feedback URL. Normal use still makes no external server calls.
- Prepares the Firefox-only release workflow with AMO upload/source artifacts, reviewer notes, and listing screenshots.
```

Screenshots:

```text
store-listing/firefox-add-ons/media/screenshots/01-hide-youtube-mix-cards-1280x800.png
store-listing/firefox-add-ons/media/screenshots/02-popup-current-page-counters-1280x800.png
store-listing/firefox-add-ons/media/screenshots/03-mix-badge-example-1280x800.png
```

AMO screenshot note:

```text
AMO supports one shared screenshot image set for the listing. Captions can be localized, but the screenshot image files themselves are not separate per locale.
```

Notes to Reviewer:

```text
YouTube Mix Blocker only runs on https://www.youtube.com/.

It removes YouTube Mix cards from YouTube home recommendations, search results, watch-page sidebar recommendations, and the end-of-video player wall. It also removes Mix playlist parameters from YouTube watch URLs so videos open as normal watch links.

The extension uses the storage permission only for local settings and optional counters shown in the popup. The activeTab permission is used by the popup to read the current tab id for the current-page counter. The YouTube host permission is needed so the content script can run on YouTube pages.

The extension does not collect, transmit, sell, or share personal data or browsing data. It has no analytics, tracking, or remote code. During normal use it does not make external server calls. The Firefox manifest declares data_collection_permissions.required as none.

If the extension is uninstalled, Firefox may open the optional feedback page at https://molodchyk.com/youtube-mix-blocker/uninstall/ with source=firefox, extension version, and browser UI language query parameters. No browsing history, settings, counters, blocked Mix details, or page URLs are sent to that feedback page.

Suggested review checks:

Install the submitted package temporarily in Firefox. Open YouTube home, search results, or a watch page that has YouTube Mix recommendations. Mix cards with URLs containing list=RD should be removed while normal video cards remain. On a watch page, let the video reach the end screen and confirm Mix suggestions in the player wall are hidden. Open a Mix watch URL such as https://www.youtube.com/watch?v=VIDEO_ID&list=RD...&start_radio=1 and confirm it is cleaned to a normal watch URL without list or start_radio. Open the extension popup and confirm the current-page counters, all-time totals, area breakdown, settings, and local page log copy action render.

Build/source:

Install dependencies with npm install, then run npm run package. The Firefox package is generated at artifacts/youtube-mix-blocker-firefox-1.5.2.zip. If AMO requests source code, upload artifacts/source/youtube-mix-blocker-firefox-1.5.2-source.zip.

The build uses scripts/build-content.mjs to combine readable source files from src/content/ into dist/content.js, apply Firefox-specific compatibility adjustments, write dist/manifest.json, and copy static files and Firefox runtime locales into dist/. The generated JavaScript is readable and is not minified or obfuscated.
```

## Release Commands

```powershell
npm run check
npm run lint
npm run package
```

`npm run package` regenerates `dist/`, removes older YouTube Mix Blocker Firefox zips under `artifacts/`, creates the AMO upload zip, and creates the reviewer source zip under `artifacts/source/`.
