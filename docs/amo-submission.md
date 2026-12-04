# AMO Submission Notes

Use this file when submitting YouTube Mix Blocker to Firefox Add-ons.

## Version 1.6.1

Add-on package

```text
artifacts/youtube-mix-blocker-firefox-1.6.1.zip
```

Reviewer source package

```text
artifacts/source/youtube-mix-blocker-firefox-1.6.1-source.zip
```

Release notes

```text
- Improves Mix detection and keeps normal videos and playlists available.
- Adds independent blocking rules, pause and resume controls, and a Clean links only preset.
- Adds optional Blur and Hide for browsing images and an option to keep Autoplay off on standalone videos.
- Adds a settings lock for force-installed Firefox copies.
- Expands the extension interface to 69 locales and keeps settings and counters on update.
```

Shared AMO screenshots

```text
store-listing/firefox-add-ons/media/screenshots/01-hide-youtube-mix-cards-1280x800.png
store-listing/firefox-add-ons/media/screenshots/02-popup-current-page-counters-1280x800.png
store-listing/firefox-add-ons/media/screenshots/03-mix-badge-example-1280x800.png
```

AMO uses one shared image set with localized captions.

Notes to reviewer

```text
YouTube Mix Blocker only runs on https://www.youtube.com/.

It hides Mix cards on YouTube Home, search, watch sidebars, and end screens, and removes Mix parameters from watch links. Blocking settings control each surface and offer optional browsing-image and autoplay controls.

The extension uses the storage permission only for local settings and optional counters shown in the popup. The activeTab permission is used by the popup to read the current tab id for the current-page counter. The YouTube host permission is needed so the content script can run on YouTube pages.

The extension does not collect, transmit, sell, or share personal data or browsing data. It has no analytics, tracking, or remote code. During normal use it does not make external server calls. The Firefox manifest declares data_collection_permissions.required as none.

If the extension is uninstalled, Firefox may open the optional feedback page at https://molodchyk.com/youtube-mix-blocker/uninstall/ with source=firefox, extension version, and browser UI language query parameters. No browsing history, settings, counters, blocked Mix details, or page URLs are sent to that feedback page.

Review steps

Load the package temporarily in Firefox and visit www.youtube.com. Check that regular videos remain visible while Mix recommendations are hidden. Open a Mix watch link to check that the video ID and timestamp are preserved after the Mix parameters are removed. Open the popup and exercise pause and resume, then use Blocking settings to try Clean links only and one of the browsing-image modes.

To reproduce the build from the reviewer source ZIP, run npm ci and npm run build. scripts/build-content.mjs produces the unminified JavaScript and other add-on files in dist/. See AMO_SOURCE_README.md.
```

## Release Commands

```powershell
npm run package
npm run check
```

`npm run package` builds the current version and writes its two ZIPs. `npm run check` verifies that they match the build and source.
