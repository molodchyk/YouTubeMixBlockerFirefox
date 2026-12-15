# Firefox project status

## 1.8.1 checks on 15 December 2026

The previous layout could split both **Estricto** and **Personalizado** at 320 CSS pixels even when there was no horizontal overflow. Measuring word positions in the packaged popup and settings reproduced this in both Spanish catalogs. The revised layout lets buttons wrap and uses the font’s own line height. The settings arrow stays at the end of the row in both text directions.

The layout check exercised all 69 catalogs at 320, 360, 384 and 720 CSS pixels with two or three modes visible. It checked the selected state, word boundaries, button bounds and touch target size. Scripts that normally allow breaks between characters were checked for overflow separately. All 2,208 cases passed in Firefox 162. These measurements use the packaged HTML and CSS with local test data.

Filtering, permissions and storage are unchanged from 1.8.0. The comparison covered every file in the extension package.

## 1.8.0 checks on 15 December 2026

Firefox 162 on desktop preserved all 94 ordinary result observations during a signed-out check of the mobile site. Of those, 88 had radio links. Both Mix cards were hidden. The same song and Mix shared an identical URL in one case. Clicking the song opened the video without its radio queue. A timestamped link kept the 45-second start.

An upgrade from signed 1.7.0 to a temporary build retained settings and counters. Firefox kept the old desktop grant and withheld the new mobile URL. The named mobile grant in popup Settings opened Firefox’s own permission prompt. After approval, an explicit reload activated filtering. The permission row fit both tested widths in 69 languages.

Firefox 162 also recovered from mobile access being removed and granted again. Desktop checks from signed 1.5.2.1 and 1.7.0 retained the saved preferences. Local fixtures verified the mobile Autoplay switch on a standalone video, playlist preservation, image controls, a recycled result in a playback queue and navigation between search and watch pages.

On an Android 14 emulator, Firefox 161 ran the temporary extension on signed-out mobile YouTube. In Strict mode all 39 individual videos remained visible while the Mix was hidden. Open video opened the matching standalone video and dismissed the popup. Blocking settings opened directly. With Keep YouTube Autoplay off enabled, the native switch showed Autoplay off and playback advanced from 45 to 54 seconds without a radio queue. The final run measured all nine visible popup controls and both visible preset buttons in settings at 44 CSS pixels high on a 400-pixel-wide screen. A touchscreen reporting a fine pointer is covered.

The reduced replay of 100 recorded search results covers five language settings. All 96 individual videos stayed visible and all four Mix cards were identified. The replay simulates the layout and missing-thumbnail transitions. It cannot measure how common those results are on YouTube.

## 1.7.0 verification on 15 December 2026

Desktop Firefox 162 retained sample preferences and counters during upgrades from signed 1.5.2.1 and 1.6.3 installs to the temporary candidate. English, Russian and Arabic language changes took effect on reopen. Local YouTube fixtures checked the radio-linked song, a changing thumbnail, an explicit Mix override, the individual watch link with its timestamp, ordinary playlists, page navigation, image controls, pause and Autoplay. Settings fit a 320-pixel viewport.

The desktop checks use intercepted local pages. A narrow desktop viewport does not establish Android device behavior.

## 1.6.3 verification on 12 December 2026

The Firefox build now keeps Home cards and shelves in YouTube's order. It retains regular videos while YouTube loads and previews thumbnails. The Blur and Hide modes use theme-matched backgrounds for new thumbnails.

- In Firefox 162.0 the same 20 thumbnail changes moved cards 20 times and hid a regular video 10 times with the signed 1.6.2 release. With 1.6.3 there were zero card moves and zero false hides. The shelf remained between sections at both tested viewport widths.
- Desktop checks passed for pause and resume, current-page controls, image modes, regular playlists, and timestamp-preserving link cleanup. The candidate kept sample settings and counters from the earlier signed release.
- On public YouTube, the toolbar popup opened, search retained regular videos and hid a Mix, and a Mix watch URL kept the video and its 20-second timestamp.
- All 110 unit tests and 69 runtime catalogs passed. Mozilla's linter reported zero errors, notices, and warnings.

## 1.6.2 release

Firefox 161.0.1 kept the English WebExtension messages when the browser's display language changed to Russian. A browser restart restored Russian in the signed 1.6.1 release. Version 1.6.2 selects the current packaged locale when the popup or settings open. The live switch from British English to Russian, Arabic, and back passed in Firefox 161.0.1. Russian pause controls and the feedback email template used the localized strings. The same-ID upgrade retained sample settings and totals.

Mozilla Add-ons published 1.6.2 on 4 December 2026. [Mozilla Add-ons listing](https://addons.mozilla.org/en-US/firefox/addon/youtube-mix-blocker/)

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
