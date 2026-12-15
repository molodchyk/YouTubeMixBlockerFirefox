# Extension Specification

This document records Firefox behavior that should stay stable across releases, especially when YouTube changes its DOM.

## Goals

- Hide YouTube Mix recommendations from supported YouTube surfaces.
- Clean Mix watch URLs so videos open as regular watch URLs.
- Avoid breaking YouTube's own lazy loading, navigation, or continuation state.
- Keep Firefox runtime and AMO listing localization explicit and reviewable.

## Supported Surfaces

- Desktop YouTube and HTTPS mobile YouTube in Firefox. Both scripts match the same sites. The popup, background, badge and page diagnostics must agree about the two sites.
- Search results pages: `/results`.
- Home and recommendation surfaces.
- Watch-page recommendations beside or below the video at `/watch`.
- Watch-page end screens.
- Watch URL cleanup for URLs containing Mix playlist parameters.

## Toolbar and settings

- If Firefox withholds access, name the current supported site in the popup. If the browser also hides the address, offer only the named mobile YouTube grant inside Settings. Prompt only after a click. Verify the tab again after a grant. Keep reload separate and check the URL before reloading it.
- The popup and options page use the same presets. An editable custom combination is saved locally when changing presets. The Custom button restores the last saved combination. Administrator rules take precedence and disable preset changes.
- Settings reflect the selected theme. An embedded illustration previews browsing image choices without contacting YouTube. Failed writes restore the saved choice and display an error.
- When one titled, playable destination is available, the popup offers **Open video** above the hidden list. Each link requires an unambiguous 11-character video ID. The destination contains only that ID and an optional validated start time from the corresponding watch URL.
- Live popup updates include the card labels, counters, issue state and link identities needed by the interface. A report copy waits for outstanding marks and capture, reloads the full report and checks the page session. A change to the badge setting refreshes open YouTube tabs.

## Mix Detection

- On mobile, use the video and radio renderer types to tell apart cards with identical links. Preserve a video before its duration appears and hide explicit radio cards regardless of the interface language. Never collapse an entire mobile section, a playback panel or a normal playlist row.
- A marker removed from an already hidden card triggers a bounded recheck of that card. Removing an unrelated section must not rescan the feed.
- Detect Mixes using primary watch links and explicit Mix markers on recognized cards.
- A channel and two actions pointing to the same song and matching radio seed establish an individual search result before its duration appears. If one action disappears, keep that decision only for the same renderer, channel node, remaining action and video ID. Discard it on conflicting evidence. Explicit Mix and collection markers retain priority.
- Numbered YouTube Music lists beginning with `RDCLAK5uy_` are ordinary playlists unless `start_radio=1` explicitly requests radio.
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
