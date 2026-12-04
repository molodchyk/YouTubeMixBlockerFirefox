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

For release notes, reviewer notes, and upload paths, see [AMO submission](../../docs/amo-submission.md).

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

The Firefox build uses scripts/build-content.mjs to bundle readable source with esbuild and copy the runtime locales from src/_locales/. The generated JavaScript is readable and unminified.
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
The build produces readable, unminified JavaScript bundles and generates the Firefox manifest.
```

The reviewer source ZIP includes [build instructions](../../AMO_SOURCE_README.md).
