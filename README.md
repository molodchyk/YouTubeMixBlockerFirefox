# YouTube Mix Blocker for Firefox

<p align="center">
  <img src="src/icons/icon-128.png" width="72" height="72" alt="YouTube Mix Blocker">
</p>

<p align="center"><strong>Hide YouTube Mix recommendations and open videos on their own.</strong></p>

<p align="center">
  <a href="https://addons.mozilla.org/en-US/firefox/addon/youtube-mix-blocker/"><strong>Install for Firefox</strong></a>
  ·
  <a href="https://github.com/molodchyk/YouTubeMixBlocker">Chrome and Opera project</a>
  ·
  <a href="https://github.com/molodchyk/YouTubeMixBlockerFirefox/releases">Releases</a>
</p>

![The YouTube Mix Blocker popup shows hidden Mix cards and cleaned links](store-listing/firefox-add-ons/media/screenshots/02-popup-current-page-counters-1280x800.png)

## What it does

- **Hide automatic Mixes** on Home, in search, in watch sidebars, and on end screens. Home keeps YouTube’s card and shelf order as thumbnails load.
- **Open a video on its own.** Mix link cleanup keeps the selected video and timestamp. **Clean links only** keeps Mix cards visible.
- **Choose what you see.** Set blocking rules by area and choose **Show**, **Blur**, or **Hide** for thumbnails, previews, and Playables artwork. You can also keep YouTube Autoplay off on standalone videos.
- **Check the popup** for this page's activity and all-time totals. Pause until you resume, or use the 15-minute option.

Available in Firefox 140 or later on desktop and Firefox 142 or later on Android. The popup and settings follow Firefox’s display language.

## Use it on Android

1. [Install the extension in Firefox](https://addons.mozilla.org/firefox/addon/youtube-mix-blocker/) and open [mobile YouTube](https://m.youtube.com/) in a Firefox tab.
2. Search for a song. When YouTube offers the song and its Mix together, the song stays visible. Selecting it opens the video without the automatic Mix queue.
3. Open **YouTube Mix Blocker** from Firefox’s extensions menu to see what was hidden or change how recommendations look.

If Firefox has withheld site access, choose **Allow access** next to `m.youtube.com` and confirm in Firefox. When Firefox hides the tab address, open **Settings** inside the popup to find that button. Choose **Reload tab** when you’re ready to restart the page. A tab that was open during the update may also need a reload.

The extension runs on the desktop and mobile YouTube websites in Firefox. The native YouTube app and YouTube Music website are outside its scope.

## Find a missing song

Open the toolbar popup on the search results page. If one hidden video can be identified, choose **Open video** beside its title. For several matches, expand **Hidden on this page** and pick the right one. A video opens in a new tab without starting the Mix. A recognized start time is preserved.

To browse the results with Mix cards visible, choose **Clean links only**. Switch back to **Strict** or **Custom** when you are done. The extension remembers your last custom rules on this device. Choose **Blocking settings** to adjust the areas or preview **Show**, **Blur** and **Hide** for thumbnails.

## Help and privacy

Use **Blocking settings** to adjust the rules. If a Mix slips through, use **A visible Mix was missed** in the popup. You can review the local diagnostic report and share it with a [GitHub issue](https://github.com/molodchyk/YouTubeMixBlockerFirefox/issues) or through **Email feedback**.

The extension handles blocking, settings, and counters locally. Firefox can open an optional feedback page on uninstall. See the [privacy policy](PRIVACY.md) for permissions and details.

<details>
<summary>Manage a force-installed copy</summary>

Set the rules while the add-on is editable and enable **Lock blocking settings when force-installed**. Firefox locks those rules in the same profile when an administrator force-installs the add-on.

Use **Export blocking policy** to download a `policies.json` for a fresh profile or another device. Firefox reads policy files at startup. [Mozilla's policy configuration guide](https://firefox-admin-docs.mozilla.org/guides/policies-configuration/)

</details>

## Build from source

```sh
npm ci
npm run build
```

Open `about:debugging#/runtime/this-firefox`, choose **Load Temporary Add-on**, and select `dist/manifest.json`.

`npm run check` runs the tests, Mozilla's linter, and checks all 69 interface catalogs in `src/_locales/`. See the [release checklist](docs/release-checklist.md) for packaging and AMO listing updates, or the [project status](PROJECT_STATUS.md) for browser verification.

## License

[GPL-3.0-only](LICENSE). If Mix Blocker saves you time, you can support development on [Buy Me a Coffee](https://buymeacoffee.com/molodchyk) or [Patreon](https://www.patreon.com/OMolodchyk).
