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

- Hides Mix cards on Home, search, watch sidebars, and end screens, with individual controls for each surface.
- Cleans Mix watch links while preserving the selected video and timestamp.
- Offers manual and 15-minute pauses, a Clean links only preset, and an opt-in rule for ordinary playlist cards.
- Offers Show, Blur, or Hide for browsing thumbnails, inline previews, and Playables artwork.
- Can keep YouTube Autoplay off on standalone videos.
- Shows the current page and all-time counters in the popup. The toolbar badge is off by default.
- Supports 69 localized extension interfaces.

## Install

Install the published extension from [Firefox Add-ons](https://addons.mozilla.org/en-US/firefox/addon/youtube-mix-blocker/).

## From Source

1. Install the pinned dependencies.

   ```powershell
   npm ci
   ```

2. Build the Firefox extension.

   ```powershell
   npm run build
   ```

3. Open `about:debugging#/runtime/this-firefox`, choose **Load Temporary Add-on**, and select `dist/manifest.json`.

## Managed installations

Choose the blocking rules in **Blocking settings** and turn on **Lock blocking settings when force-installed** while the add-on is editable. Firefox locks those rules in the same profile when an administrator force-installs the add-on. The lock ends any active pause.

**Export blocking policy** downloads a `policies.json` that an administrator can use to apply the selected rules to a fresh profile or another device. Firefox reads policy files at startup. [Mozilla policy configuration guide](https://firefox-admin-docs.mozilla.org/guides/policies-configuration/)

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

`npm run check` runs the unit tests, Mozilla's linter, and the release checks.
`npm run verify:locales` checks the message keys, placeholders, and language tags in all 69 runtime locale folders.
`npm run verify:manifest` checks generated manifest paths.
`npm run verify:release` runs release-facing metadata, privacy, and package-shape checks.
`npm run lint` validates the generated extension with Mozilla's `web-ext` linter.

## Project Structure

- `src/app/` contains the background, content, popup, and settings entry points.
- `src/features/` contains blocking, playback, images, diagnostics, and settings.
- `src/platform/firefox/` contains Firefox WebExtensions and policy integration.
- `src/_locales/` contains the extension's message catalogs.
- `dist/` contains the generated Firefox build.
- `store-listing/firefox-add-ons/` contains AMO listing text and screenshot assets.
- `artifacts/` contains local AMO upload and reviewer source ZIPs.

See [Project status](PROJECT_STATUS.md) for the Firefox verification record.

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
