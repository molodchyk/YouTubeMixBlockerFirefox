# Firefox Add-ons Screenshots

Upload these screenshots to AMO in this order:

```text
store-listing/firefox-add-ons/media/screenshots/01-hide-youtube-mix-cards-1280x800.png
store-listing/firefox-add-ons/media/screenshots/02-popup-current-page-counters-1280x800.png
store-listing/firefox-add-ons/media/screenshots/03-mix-badge-example-1280x800.png
```

AMO supports one shared screenshot image set for an add-on listing. Screenshot captions can be localized, but AMO does not provide separate per-locale screenshot image uploads for the same add-on listing.

The screenshots are 1280x800 PNG files, matching Mozilla's recommended 1.6:1 display ratio.

English source captions are stored in:

```text
store-listing/firefox-add-ons/media/screenshots/captions.en-US.json
```

Localized AMO caption payloads are stored in:

```text
store-listing/firefox-add-ons/media/screenshots/captions.json
```

Use those captions as the source for AMO localized screenshot captions. They intentionally explain the behavior shown in each English screenshot, because AMO uses one shared image set across locales.

Verify and publish localized captions with:

```powershell
npm run verify:amo-screenshot-captions
. .\secret\amo-env.ps1
npm run amo:screenshot-captions:publish:dry-run
npm run amo:screenshot-captions:publish
```

Sources:

- Screenshot 1 and 3 are copied from the Chrome Web Store media set in the parent project.
- Screenshot 2 is rendered from the Firefox popup markup and CSS with sample local counters for the redesigned popup.

Regenerate the set with:

```powershell
npm run render:amo-screenshots
```

The renderer uses Chrome or Edge headless mode. Set `CHROME_PATH` or pass `--chrome=C:\Path\To\chrome.exe` if the browser is not installed in a default location.
