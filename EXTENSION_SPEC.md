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

## Home Grid Behavior

- Soft-collapse recognized Mix renderers so the blocking rules can restore them.
- Preserve YouTube's card and shelf order as thumbnails, previews, and continuation items load.
- Keep loading shells attached so YouTube can fill them with recommendations.

## Firefox Behavior

Firefox build output lives in `dist/`.

The Mix detector uses the card type and primary action when a normal video result has a radio link such as:

`/watch?v=nD6SKgwXRVo&list=RDnD6SKgwXRVo&start_radio=1`

Preserve the video card if the surrounding renderer shows that its primary action opens a standalone video. A matching plain link can establish the standalone video even when YouTube temporarily hides that link during a thumbnail or preview change.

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
