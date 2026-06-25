# Project Status

This file tracks what the Firefox extension is currently supposed to do, what is implemented, what has been tested, and what still needs attention.

## Intended Functionality

The extension is intended to:

- Block YouTube Mix cards on YouTube search results pages.
- Block YouTube Mix cards on YouTube recommendation surfaces.
- Block YouTube Mix cards in the sidebar recommendation column on watch pages.
- Clean YouTube watch URLs by removing Mix playlist parameters.
- Show optional popup counters for blocked Mix cards and cleaned Mix URLs.
- Optionally show a per-page badge counter when the user enables it.
- Let the popup follow system theme by default, with optional light and dark modes.
- Keep Firefox runtime UI localization at the tracked 50-locale set.
- Keep AMO listing metadata source structured and reviewable.

## Feature Matrix

| Feature | Intended | Implemented | Tested | Notes |
|---|---:|---:|---:|---|
| Block Mix cards on search results | Yes | Yes | Needs retest | Detects links containing `list=RD`, with a Firefox guard for single-video radio URLs. |
| Block Mix cards on recommendations | Yes | Yes | Needs retest | Soft-collapses the outer `ytd-rich-item-renderer` on the home grid and visually compacts the early feed rows without DOM reordering. |
| Block Mix cards in watch-page sidebar | Yes | Yes | Needs retest | Soft-collapses sidebar Mix renderers to preserve YouTube continuation loading state. |
| Remove empty recommendation grid slots | Yes | Yes | Needs retest | Removes truly empty `ytd-rich-item-renderer` shells and skips hidden/hollow rich items left by Mix blocking or ad blockers during early-row compaction. |
| Block Mix cards added after page load | Yes | Yes | Needs retest | Uses a `MutationObserver` because YouTube is a SPA. |
| Clean watch URLs | Yes | Yes | Needs retest | Redirects direct Mix watch URLs to the plain video URL and sanitizes YouTube SPA history writes. |
| Popup all-time counters | Yes | Yes | Needs retest | Tracks total blocked Mix cards, surface breakdown, and cleaned Mix URLs; updates live while popup is open. |
| Optional current-page badge counter | Yes | Yes | Needs retest | Disabled by default; resets on full page loads and YouTube SPA navigation. |
| Popup theme mode | Yes | Yes | Needs retest | Supports system, light, and dark modes. |
| Runtime UI localization | Yes | Yes | JSON validated | 50 Firefox locale folders live under `src/_locales/`. |
| AMO listing source | Yes | Scaffolded | Needs approval | English AMO listing source lives under `store-listing/firefox-add-ons/amo-listing/`. |

## Confirmed Working

- Source modularization builds into `dist/content.js`.
- `dist/content.js`, `dist/background.js`, and `scripts/build-content.mjs` pass syntax checks.
- `dist/manifest.json` parses as valid JSON.
- Locale `messages.json` files parse as valid JSON.
- `src/_locales/` is copied into `dist/_locales/` by the build script.
- `npm run verify:locales` checks the 50-locale Firefox runtime set.

## Needs Manual Testing

- Search results page:
  - Direct load of `https://www.youtube.com/results?...`.
  - Infinite scroll / newly loaded search result items.
  - YouTube SPA navigation into and away from search results.

- Recommendations:
  - Home page recommendations.
  - Newly loaded recommendations after scrolling or navigating.
  - Confirm blocked Mixes do not leave empty rich-grid gaps in the first three visible rows.
  - Confirm aggressive scrolling to the feed bottom does not cause visible up/down scroll jumps while YouTube loads more items.
  - Confirm behavior with and without common ad blockers.
  - Confirm non-Mix playlist/course cards with `list=PL...` are not blocked.

- Watch page sidebar recommendations:
  - Sidebar Mix cards rendered as `yt-lockup-view-model`.
  - Sidebar Mix cards rendered as older compact video renderer containers.
  - Confirm removing/sidebar collapsing does not affect the main video, player, description, comments, or playlist panel.

- Watch URL cleanup:
  - Direct load of a watch URL with `list=RD...`.
  - Direct load of a watch URL with both `list=RD...` and `start_radio`.
  - Confirm direct Mix watch URLs redirect to the plain video URL.
  - Confirm the main watch page content still loads after cleanup.
  - Browser back/forward navigation after cleanup.

- Extension packaging:
  - Load `dist/manifest.json` as a temporary add-on in Firefox desktop.
  - Confirm localized name/description appear for supported Firefox browser locales.
  - Confirm Arabic and Hebrew popup UI gets `dir="rtl"`.
  - Confirm whether the same Firefox build can run on Firefox Android.

- Popup and badge:
  - Confirm the popup opens from the extension action.
  - Confirm all-time counters increase when Mix cards are removed.
  - Confirm counters update live while the popup is open and the page scrolls.
  - Confirm cleaned URL counter increases when a Mix watch URL is cleaned.
  - Confirm detailed breakdown can be hidden and shown again.
  - Confirm badge counter is hidden by default.
  - Confirm badge counter appears only after enabling it and only when current-page blocked count is greater than 0.
  - Confirm system, light, and dark popup theme modes render correctly.
  - Confirm reset counters asks for confirmation and clears totals.

## Known Bugs

- None currently documented.

## Missing / Planned

- Approve English AMO description formatting before adding localized AMO descriptions.
- Add a publishing script for AMO listing metadata after the payload format is approved.
- Add automated tests for pure URL cleanup and Mix URL detection logic.
- Consider persisting per-tab current-page counters across background service worker restarts if needed.
- Consider splitting `src/background.js` into `src/background/` if background logic grows.
- Keep `CHANGELOG.md` updated when behavior changes.

## Project Structure Notes

- Edit content-script source in `src/content/`.
- Edit Firefox runtime locale metadata in `src/_locales/`.
- Run `npm run build` to regenerate the Firefox build in `dist/`.
- Load `dist/manifest.json` in Firefox as a temporary add-on.
- Keep AMO listing metadata under `store-listing/firefox-add-ons/`.
- Keep observed YouTube DOM notes in `YOUTUBE_ELEMENTS.md`.
