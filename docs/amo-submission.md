# AMO Submission Notes

Use this file when submitting YouTube Mix Blocker to Firefox Add-ons.

## Version 1.5.1 Fields

Upload package:

```text
artifacts/youtube-mix-blocker-firefox-1.5.1.zip
```

Upload source code:

```text
artifacts/source/youtube-mix-blocker-firefox-1.5.1-source.zip
```

Version:

```text
1.5.1
```

Release Notes:

```text
- Added 50-language extension UI localization.
- Improved Firefox home-page Mix blocking for Mix URLs that use list=RD{videoId}.
- Fixed Firefox current-page badge counts across YouTube navigation.
- Fixed a Firefox watch-sidebar issue where YouTube's loading spinner could remain stuck after scrolling newly loaded sidebar recommendations.
- Includes all reliability improvements from version 1.5: Mix URL cleanup, watch-sidebar blocking, and optional counters.
```

Notes to Reviewer:

```text
YouTube Mix Blocker only runs on https://www.youtube.com/.

It removes YouTube Mix cards from YouTube home recommendations, search results, and watch-page sidebar recommendations. It also removes Mix playlist parameters from YouTube watch URLs so videos open as normal watch links.

The extension uses the storage permission only for local settings and optional counters shown in the popup. The activeTab permission is used by the popup to read the current tab id for the current-page counter. The YouTube host permission is needed so the content script can run on YouTube pages.

The extension does not collect, transmit, sell, or share personal data or browsing data. It has no analytics, tracking, remote code, or external server calls. The Firefox manifest declares data_collection_permissions.required as none.

Suggested review checks:

Install the submitted package temporarily in Firefox. Open YouTube home, search results, or a watch page that has YouTube Mix recommendations. Mix cards with URLs containing list=RD should be removed while normal video cards remain. Open a Mix watch URL such as https://www.youtube.com/watch?v=VIDEO_ID&list=RD...&start_radio=1 and confirm it is cleaned to a normal watch URL without list or start_radio. Open the extension popup and confirm the counters and settings render.

Build/source:

Install dependencies with npm install, then run npm run package. The Firefox package is generated at artifacts/youtube-mix-blocker-firefox-1.5.1.zip. If AMO requests source code, upload artifacts/source/youtube-mix-blocker-firefox-1.5.1-source.zip.

The build uses scripts/build-content.mjs to combine readable source files from src/content/ into dist/content.js, apply Firefox-specific compatibility adjustments, write dist/manifest.json, and copy static files and Firefox runtime locales into dist/. The generated JavaScript is readable and is not minified or obfuscated.
```

## Release Commands

```powershell
npm run check
npm run lint
npm run package
```

`npm run package` regenerates `dist/`, removes older YouTube Mix Blocker Firefox zips under `artifacts/`, creates the AMO upload zip, and creates the reviewer source zip under `artifacts/source/`.
