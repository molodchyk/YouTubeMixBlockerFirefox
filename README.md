# YouTube Mix Blocker for Firefox

<p align="center">
  <a href="https://addons.mozilla.org/en-US/firefox/addon/youtube-mix-blocker/">
    <img src="src/icons/icon-128.png" alt="YouTube Mix Blocker icon" width="96" height="96">
  </a>
</p>

A small Firefox extension that removes YouTube Mix recommendations from YouTube pages and cleans Mix watch URLs so videos open as regular video links.

[![Firefox Add-ons](https://img.shields.io/amo/v/youtube-mix-blocker.svg?label=Firefox%20Add-ons&color=blue)](https://addons.mozilla.org/en-US/firefox/addon/youtube-mix-blocker/)
[![License: GPL-3.0-only](https://img.shields.io/badge/License-GPL--3.0--only-blue.svg)](LICENSE)

## Features

- Blocks YouTube Mix cards in recommendations.
- Blocks YouTube Mix cards in search results.
- Blocks YouTube Mix cards in watch-page sidebar recommendations.
- Blocks YouTube Mix cards in YouTube player end screens.
- Removes empty home-grid spaces left behind after Mix cards are blocked.
- Cleans Mix watch URLs by removing Mix playlist parameters.
- Includes an optional popup with counters for blocked Mixes and cleaned URLs.
- Keeps the badge counter disabled by default.
- Supports 50 localized Firefox extension UI languages.

## Install

Install the published extension from [Firefox Add-ons](https://addons.mozilla.org/en-US/firefox/addon/youtube-mix-blocker/).

## From Source

1. Install dependencies:

   ```powershell
   npm install
   ```

2. Build the Firefox extension:

   ```powershell
   npm run build
   ```

3. Open `about:debugging#/runtime/this-firefox`, choose **Load Temporary Add-on**, and select `dist/manifest.json`.

## Development

Source files live in `src/`. Build output is generated into `dist/`.

Useful commands:

```powershell
npm run build
npm run verify:locales
npm run verify:manifest
npm run verify:release
npm run amo:listing:preview
npm run amo:listing:build
npm run lint
npm run package
npm run check
```

`npm run check` builds the extension and runs syntax checks on generated JavaScript files.
`npm run verify:locales` confirms Firefox has exactly the 50 supported runtime locale folders.
`npm run verify:manifest` checks generated manifest paths.
`npm run verify:release` runs release-facing metadata, privacy, and package-shape checks.
`npm run lint` validates the generated extension with Mozilla's `web-ext` linter.

## Project Structure

- `src/` - extension source files.
- `src/content/` - YouTube page detection, blocking, URL cleanup, and SPA event handling.
- `src/popup/` - extension popup UI.
- `src/_locales/` - Firefox runtime localization messages.
- `dist/` - generated Firefox build.
- `docs/` - release checklist and project notes.
- `store-listing/firefox-add-ons/` - AMO listing text, reviewer notes, localization status, and AMO metadata source.
- `artifacts/` - locally generated AMO upload and source packages.

## AMO Listing

The AMO listing metadata source lives under:

```text
store-listing/firefox-add-ons/amo-listing/
```

Preview the current AMO payload:

```powershell
npm run amo:listing:preview
```

Build the generated payload file:

```powershell
npm run amo:listing:build
```

Local AMO credentials belong in `secret/`, which is ignored by Git and excluded from generated artifacts.

## Privacy

YouTube Mix Blocker does not collect, transmit, sell, or share personal data or browsing data. Settings and counters are stored locally in the browser and are used only to provide the extension's features.

The extension uses `activeTab`, `storage`, and the `https://www.youtube.com/*` host permission. During normal use it does not make network requests and does not use analytics, ads, tracking, content scripts on non-YouTube sites, or remote code. Firefox may open an optional feedback page after uninstall with `source=firefox`, version, and UI language parameters.

See [PRIVACY.md](PRIVACY.md) for the full privacy policy.

## Release Notes

See [CHANGELOG.md](CHANGELOG.md).

## Feedback

Feedback is welcome. You can leave a review on [Firefox Add-ons](https://addons.mozilla.org/en-US/firefox/addon/youtube-mix-blocker/), open an issue on GitHub, or write to [molodchykr@gmail.com](mailto:molodchykr@gmail.com).

## Support

If this extension saves you time and you want to support its development:

[![Buy Me a Coffee](https://img.shields.io/badge/Buy%20Me%20a%20Coffee-support-FFDD00?logo=buymeacoffee&logoColor=000)](https://buymeacoffee.com/molodchyk)
[![Patreon](https://img.shields.io/badge/Patreon-support-F96854?logo=patreon&logoColor=fff)](https://www.patreon.com/OMolodchyk)

## License

Licensed under GPL-3.0-only. See [LICENSE](LICENSE).
