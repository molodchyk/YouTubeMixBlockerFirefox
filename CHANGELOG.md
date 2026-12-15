# Changelog

## Unreleased

## Version 1.8.1

- Keeps blocking modes readable in the popup and settings. If the names need more space, the buttons can move to a new row.
- Clarifies the counters, video sidebar and light theme labels in Spanish for Spain and Latin America.

## Version 1.8.0

- Adds access to `m.youtube.com` so Firefox for Android can filter Mixes on the mobile site. A song and a Mix can have identical links. The song stays visible, even while its thumbnail is loading.
- Keeps **Open video** on the mobile site with the original start time. **Clean links only** leaves Mix cards visible. Mobile thumbnail controls leave the player alone.
- Offers **Allow access** when Firefox has withheld access to the current YouTube site. You decide when to reload an existing tab.
- Restores a song when YouTube removes its Mix marker and keeps playback queue entries visible.

## Version 1.7.0

- Keeps an ordinary song visible if its thumbnail or title link disappears briefly while the search result is loading. Numbered YouTube Music playlists keep their queue.
- Gives you a direct **Open video** shortcut when the hidden results point to one identifiable video. Keeps a valid start time and leaves out the Mix queue and tracking parameters.
- Lets you switch between **Strict**, **Clean links only** and your saved **Custom** rules from the popup. Locked settings stay locked.
- Adds a local preview for **Show**, **Blur** and **Hide**. Settings follow the popup theme and restore the saved choice if a write fails.
- Keeps keyboard focus in the hidden list during counter updates and refreshes badges across open YouTube tabs. The popup requests full diagnostic evidence when you copy a report and checks that the page still matches.

## Version 1.6.3

- Keeps YouTube Home cards and shelves in YouTube's order while hiding Mix cards.
- Keeps regular video cards visible as their thumbnails and previews load.
- Matches Blur and Hide thumbnail placeholders to YouTube's light or dark theme.

## Version 1.6.2

- The popup and blocking settings pick up a Firefox interface language change the next time they open.

## Version 1.6.1

- Brings the Firefox build to the Chrome 1.6.1 blocking and popup interface while preserving the published Firefox add-on ID, settings, and counters.
- Improves Mix detection and Home layout stability. Preserves regular videos, playlist queues, and watch timestamps.
- Adds independent blocking rules, Clean links only, optional playlist card hiding, and manual and 15-minute pauses.
- Adds Show, Blur, and Hide for browsing images and an option to keep Autoplay off on standalone videos.
- Adds a settings lock for force-installed Firefox copies and exports Firefox enterprise policy from the active rules.
- Expands the extension interface from 50 to 69 locale catalogs and updates the AMO screenshots.

## Version 1.5.2.1

- Hides the popup's current-page counter panel on non-YouTube tabs.

## Version 1.5.2

- Splits the Firefox extension into a Firefox-only project.
- Moves Firefox runtime locales to `src/_locales/`.
- Uses `dist/` as the single Firefox build output.
- Adds structured AMO listing metadata source and localization status tracking.
- Adds AMO release artifacts for the upload zip, source zip, and copy-paste submission notes.
- Adds end-of-video player Mix blocking and the redesigned popup from the parent project.
- Adds a Firefox-tagged optional uninstall feedback URL.
- Adds AMO-ready screenshots for the Firefox listing.

## Version 1.5.1

- Removes empty spaces left in the YouTube home grid after Mix cards are blocked.
- Adds 50-language extension UI localization.
- Improves Firefox home-page Mix blocking for Mix URLs that use `list=RD{videoId}`.
- Fixes Firefox current-page badge counts across YouTube navigation.
- Fixes a Firefox watch-sidebar issue where YouTube's loading spinner could remain stuck after scrolling newly loaded sidebar recommendations.
- Improves popup layout resilience for longer localized labels.

## Version 1.5

- Adds automatic cleanup of YouTube Mix watch URLs.
- Improves blocking of YouTube Mix cards in watch-page sidebar recommendations.
- Adds an optional popup with all-time counters and a disabled-by-default current-page badge counter.
- Adds English, German, and Ukrainian localization support.
- Reworks the extension internals for easier maintenance.

## Version 1.4

- Blocks YouTube Mixes on the recommended page.
- Blocks YouTube Mixes on YouTube search results pages.

## Version 1.0

- Blocks YouTube Mixes from the search "youtube.com/results" page.
