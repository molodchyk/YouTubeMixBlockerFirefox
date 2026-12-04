# Extension Specification

This document records Firefox behavior that should stay stable across releases, especially when YouTube changes its DOM.

## Goals

- Hide YouTube Mix recommendations from supported YouTube surfaces.
- Clean Mix watch URLs so videos open as regular watch URLs.
- Avoid breaking YouTube's own lazy loading, navigation, or continuation state.
- Keep Firefox runtime and AMO listing localization explicit and reviewable.

## Supported Surfaces

- Search results pages: `/results`.
- Home and recommendation surfaces.
- Watch-page sidebar recommendations: `/watch`.
- Watch-page end screens.
- Watch URL cleanup for URLs containing Mix playlist parameters.

## Mix Detection

- Detect Mixes using primary watch links and explicit Mix markers on recognized cards.
- Preserve ordinary videos that have a secondary radio link and leave the active playback queue intact.
- The extension reports blocked Mixes to the background script for local counters.

## Home Grid Gap Handling

On YouTube's home grid, Mix cards must be soft-collapsed and the early grid rows must be visually compacted without moving DOM nodes.

Rules:

- Keep `ytd-rich-item-renderer` nodes in DOM order. Do not move lower cards upward with DOM insertion APIs.
- Avoid hard-removing normal rich-item Mix renderers on the home grid; YouTube may refill/re-render the same items and still leave row gaps.
- Remove only truly empty rich-item shells whose direct `#content` has no child elements, links, images, thumbnails, or text.
- Use bounded visual compaction with flex `order` only for the early visible home-feed rows where Mix gaps appear.
- Treat soft-blocked Mix items, unhydrated rich items, and ad-blocker hollow rich items as unavailable layout slots.
- Treat a rich item as usable only when its outer box and visible link/thumbnail area are present.
- Re-run bounded compaction on later grid mutations, because YouTube can hydrate replacement cards after the first removal pass.
- Do not apply whole-feed ordering or delayed broad compaction near the continuation loader; that can cause visible scroll jumps when the user reaches the bottom before YouTube finishes loading.
- Mark extension-applied ordering with a private attribute and update by diffing desired order values to minimize layout churn.

## Firefox Behavior

Firefox build output lives in `dist/`.

The Mix detector uses the card type and primary action when a normal video result has a radio link such as:

`/watch?v=nD6SKgwXRVo&list=RDnD6SKgwXRVo&start_radio=1`

Preserve the video card if the surrounding renderer shows that its primary action opens a standalone video.

On watch pages, Mix sidebar renderer tags are soft-collapsed instead of removed so YouTube's continuation loading state stays intact.

The published Gecko add-on ID is `youtube-mix-blocker@molodchyk.dev`. Keep it for release updates so Firefox retains local settings and counters. Firefox policy uses `ExtensionSettings` for installation and `3rdparty.Extensions` for administrator rules.

## Localization Rules

- Firefox runtime locales live under `src/_locales/`.
- AMO listing metadata lives under `store-listing/firefox-add-ons/amo-listing/`.
- Runtime messages and AMO listing copy have independent locale lists and release checks.
- Do not upload generated localized AMO descriptions until the English source formatting is approved.

## Release Rules

- Firefox release packages are built from `dist/`.
- Build with `npm run package`.
- Validate with `npm run check` and `npm run lint`.
- Bump the manifest version when preparing a new AMO release.
