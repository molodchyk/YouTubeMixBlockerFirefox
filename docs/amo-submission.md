# AMO Submission Notes

Use this file when submitting YouTube Mix Blocker to Firefox Add-ons.

## Version 1.8.0

Add-on package

```text
artifacts/youtube-mix-blocker-firefox-1.8.0.zip
```

Reviewer source package

```text
artifacts/source/youtube-mix-blocker-firefox-1.8.0-source.zip
```

Release notes

```text
- Firefox for Android now filters Mixes on m.youtube.com. The new site permission lets the extension work on mobile YouTube.
- Individual songs stay visible when YouTube gives a song and its Mix the same link. Open video keeps your start time on the mobile site.
- If Firefox has withheld access, open the extension on YouTube and choose Allow access. Look in Settings in the popup if Firefox hides the tab address. Reload the tab when you are ready.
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
The existing desktop YouTube permission is unchanged. Version 1.8.0 adds https://m.youtube.com/* to host_permissions and both content scripts so Firefox can filter the mobile website. Access is limited to the two YouTube sites. If Firefox withholds access, the popup names the site before requesting permission. If Firefox also hides the tab address, Settings in the popup offers the named mobile site. A user click is required. Reload is a separate action.

It hides Mix cards on YouTube Home, search, watch sidebars, and end screens, and removes Mix parameters from watch links. Blocking settings control each surface and offer optional browsing-image and autoplay controls.

The storage permission covers local preferences, counters and bounded per-tab diagnostics. The popup uses activeTab for the current tab. The YouTube host permission allows content scripts and lets a badge preference change update open YouTube tabs. Choosing Copy page log places a report on the clipboard for review. It can include YouTube URLs, visible card text and partial page structure. Nothing is submitted automatically.

The extension does not collect, transmit, sell, or share personal data or browsing data. It has no analytics, tracking, or remote code. During normal use it does not make external server calls. The Firefox manifest declares data_collection_permissions.required as none.

If the extension is uninstalled, Firefox may open the optional feedback page at https://molodchyk.com/youtube-mix-blocker/uninstall/ with source=firefox, extension version, and browser UI language query parameters. No browsing history, settings, counters, blocked Mix details, or page URLs are sent to that feedback page.

Review steps

In Firefox for Android visit m.youtube.com and search for a song such as Misty by Erroll Garner. If a song and a Mix are both offered, the song should stay visible. Choose Clean links only and then Strict to compare. Try Open video on a hidden card, as well as a regular playlist and its queue.

Load the package temporarily in Firefox and visit www.youtube.com. Check that regular videos remain visible while Mix recommendations are hidden. Open a Mix watch link and check the video ID and timestamp after cleanup. If a hidden card identifies a video, use Open video in the popup. When one titled destination is available the popup also shows it above the detailed list.

Change a surface in Blocking settings. In the popup select Clean links only, Strict and then Custom. Check the saved choice, pause and resume, and try the browsing-image preview. The preview is a built-in illustration and uses no network requests.

With the required Firefox language packs installed, switch the browser's display language and open the popup and Blocking settings again. Both should use the current Firefox language.

To reproduce the build from the reviewer source ZIP, run npm ci and npm run build. scripts/build-content.mjs produces the unminified JavaScript and other add-on files in dist/. See AMO_SOURCE_README.md.
```

## Release Commands

```powershell
npm run package
npm run check
```

`npm run package` builds the current version and writes its two ZIPs. `npm run check` verifies that they match the build and source.
