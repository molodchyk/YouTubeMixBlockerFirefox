# Firefox project status

## 1.6.2 release candidate

Firefox 161.0.1 kept the English WebExtension messages when the browser's display language changed to Russian. A browser restart restored Russian in the signed 1.6.1 release. The candidate selects the current packaged locale when the popup or settings open. The live switch from British English to Russian, Arabic, and back passed in Firefox 161.0.1. Russian pause controls and the feedback email template used the localized strings. The same-ID upgrade retained sample settings and totals.

## 1.6.1 release

The Firefox runtime and interface are based on Chrome 1.6.1 at `bca00f85de2e19f77d124bddd9a1118876555a99`. Firefox keeps the published add-on ID `youtube-mix-blocker@molodchyk.dev`, its existing permissions, and the same local storage for preferences and all-time counters.

The build preserves the Firefox background script entry point, uses Firefox's extension origin for trusted popup and settings messages, and exports Firefox enterprise policy from the blocking settings page.

## Verification on 4 December 2026

- Firefox Desktop 161.0.1 kept sample counters and preferences when 1.6.1 was loaded over the signed AMO 1.5.2.1 release in the same profile.
- Firefox verified Home, late-added Mix cards, search, watch sidebars, end screens, and direct and in-page watch URL cleanup. Ordinary videos, playlist queues, and watch timestamps were preserved.
- The Firefox popup verified manual pause, timed pause, and resume. Settings verified the standalone Autoplay switch and Show, Blur, and Hide for browsing images, inline previews, and Playables artwork.
- Firefox settings fit a 320-pixel viewport, and image protection was active on the fixture's first paint.
- Firefox Developer Edition 162.0 verified policy export, an editable installation switching to force-installed with a prepared rules lock, and a fresh force-install with administrator-supplied rules. Both locks refused settings changes and pause.
- The build verifies all 69 extension catalogs. Native Firefox rendered German, Arabic with right-to-left layout, Japanese, British English, and Burmese. The AMO listing has 64 source locales and 43 published descriptions and caption locales. [Localization status](store-listing/firefox-add-ons/localization-status.md)

Mozilla Add-ons published 1.6.1 on 4 December 2026. [Mozilla Add-ons listing](https://addons.mozilla.org/en-US/firefox/addon/youtube-mix-blocker/)

## Release files

- [Release checklist](docs/release-checklist.md)
- [AMO submission and reviewer notes](docs/amo-submission.md)
- [Source build instructions](AMO_SOURCE_README.md)
- [Firefox behavior specification](EXTENSION_SPEC.md)
