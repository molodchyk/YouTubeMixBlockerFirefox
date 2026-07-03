# Firefox Add-ons Listing Fields

Paste-ready values for the Firefox Add-ons Developer Hub listing form.

## Add-on

Name:

```text
YouTube Mix Blocker
```

Add-on URL:

```text
https://addons.mozilla.org/addon/youtube-mix-blocker/
```

Summary:

```text
Blocks YouTube Mixes and cleans Mix watch URLs.
```

Description:

```markdown
YouTube Mix Blocker removes YouTube Mix recommendations from YouTube pages and cleans Mix watch URLs so videos open as regular video links.

It is designed to stay quiet and minimal: no feed replacement, no recommendations of its own, and no attention-grabbing UI unless you choose to open the popup.

**Features**

- Blocks YouTube Mix cards in recommendations.
- Blocks YouTube Mix cards in search results.
- Blocks YouTube Mix cards in watch-page sidebar recommendations.
- Cleans Mix watch URLs by removing Mix playlist parameters.
- Includes optional counters for blocked Mixes and cleaned URLs.
- Keeps the badge counter disabled by default.

**Privacy**

This extension only runs on YouTube pages. It does not collect, sell, or transmit your browsing data. Settings and counters stay locally in the browser.

**Open source**

GPL-3.0 licensed source code is available on [GitHub](https://github.com/molodchyk/YouTubeMixBlockerFirefox).
```

Experimental:

```text
No
```

Requires payment, non-free services or software, or additional hardware:

```text
No
```

Categories:

```text
Photos, Music & Videos
Search Tools
Privacy & Security
```

## Screenshots

Upload files in this order:

```text
store-listing/firefox-add-ons/media/screenshots/01-hide-youtube-mix-cards-1280x800.png
store-listing/firefox-add-ons/media/screenshots/02-popup-current-page-counters-1280x800.png
store-listing/firefox-add-ons/media/screenshots/03-mix-badge-example-1280x800.png
```

Caption 1:

```text
YouTube Mix recommendation cards are removed while normal videos and the rest of YouTube stay unchanged.
```

Caption 2:

```text
The popup shows what happened on the current page, all-time totals, and which YouTube areas had Mix cards hidden.
```

Caption 3:

```text
The blocker targets YouTube Mix cards and badges like this, including Mix suggestions in recommendations, search, sidebars, and end screens.
```

Screenshot requirements:

```text
Use PNG. Current prepared screenshots are 1280 x 800 pixels, matching Mozilla's recommended 1.6:1 display ratio.
```

Screenshot localization note:

```text
AMO supports one shared screenshot image set for the listing. Captions can be localized, but the screenshot image files themselves are not separate per locale.
```

Support email:

```text
molodchykr@gmail.com
```

Support website:

```text
https://github.com/molodchyk/YouTubeMixBlockerFirefox/issues
```

License:

```text
GNU General Public License v3.0 only
```

Privacy Policy:

```text
YouTube Mix Blocker does not collect, transmit, sell, or share personal data or browsing data.

The extension runs only on YouTube pages. It uses local browser storage only for extension settings and optional counters, such as blocked Mix cards and cleaned Mix URLs. This data stays on your device and is not sent to the developer or to any external server.

The extension does not use analytics, tracking, advertising, or remote code.

If the extension is uninstalled, Firefox may open an optional feedback page at:
https://molodchyk.com/youtube-mix-blocker/uninstall/

The uninstall feedback URL includes only source=firefox, the extension version, and the browser UI language so feedback can be grouped correctly. The extension does not send browsing history, settings, counters, blocked Mix details, or page URLs to that feedback page.

Full privacy policy:
https://github.com/molodchyk/YouTubeMixBlockerFirefox/blob/main/PRIVACY.md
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

Build instructions:

Install dependencies with npm install, then run npm run package. The Firefox package is generated at artifacts/youtube-mix-blocker-firefox-1.5.2.zip. If AMO requests source code, upload artifacts/source/youtube-mix-blocker-firefox-1.5.2-source.zip.
```

## What's New

Version:

```text
1.5.2
```

Release notes:

```text
- Adds blocking for YouTube Mix suggestions shown in the end-of-video player wall.
- Redesigns the popup with current-page counts, all-time totals, per-area breakdowns, and a local page log copy action.
- Localizes the new popup labels across all 50 packaged Firefox runtime UI locales.
- Adds an optional Firefox-tagged uninstall feedback URL. Normal use still makes no external server calls.
- Prepares the Firefox-only release workflow with AMO upload/source artifacts, reviewer notes, and listing screenshots.
```

## Upload Package

```text
artifacts/youtube-mix-blocker-firefox-1.5.2.zip
```

Upload source code:

```text
artifacts/source/youtube-mix-blocker-firefox-1.5.2-source.zip
```

GitHub release:

```text
https://github.com/molodchyk/YouTubeMixBlockerFirefox/releases/tag/v1.5.2
```

## Additional Details

Tags:

```text
youtube
music
content blocker
privacy
search
streaming
```

Contributions URL:

```text
https://buymeacoffee.com/molodchyk
```

Alternative contributions URL:

```text
https://www.patreon.com/OMolodchyk
```

Default Locale:

```text
English (US)
```

Homepage:

```text
https://github.com/molodchyk/YouTubeMixBlockerFirefox
```

## Technical Details

Developer Comments:

```text
YouTube Mix Blocker is open source and intentionally minimal. It only runs on YouTube pages, does not use remote code, and does not collect or transmit browsing data.

The extension sets an optional uninstall feedback URL with source=firefox, extension version, and browser UI language query parameters so uninstall feedback can be distinguished from the Chrome build.

The Firefox build uses scripts/build-content.mjs to combine readable source files from src/content/ into dist/content.js, apply Firefox-specific compatibility adjustments, and copy Firefox runtime locales from src/_locales/. The generated JavaScript is not minified or obfuscated.
```

UUID:

```text
youtube-mix-blocker@molodchyk.dev
```

Whiteboard:

```text

```

## Source Code Question

Do you use any code generators, minifiers, bundlers, template engines, or other tools that process source files into files included in the extension?

Answer:

```text
Yes
```

Reason:

```text
The extension does not use minification or obfuscation, but it does use scripts/build-content.mjs to generate the submitted Firefox build. That script combines the readable source files in src/content/ into dist/content.js, applies Firefox-specific compatibility adjustments, and copies static files such as the manifest, popup, icons, background script, and Firefox runtime locale files from src/_locales/ into dist.
```

Source code / build instructions to provide if AMO asks:

```text
The source code is available at https://github.com/molodchyk/YouTubeMixBlockerFirefox.

To reproduce the Firefox package:

Use Node.js v24.16.0 and npm 10.5.0.

Install Node.js from https://nodejs.org/.

From the repository root, run:

npm install
npm run package

This generates artifacts/youtube-mix-blocker-firefox-1.5.2.zip and artifacts/source/youtube-mix-blocker-firefox-1.5.2-source.zip from the source tree.

The relevant build script is scripts/build-content.mjs. The generated JavaScript is readable and not minified or obfuscated.

The source package includes AMO_SOURCE_README.md with the same build instructions.
```
