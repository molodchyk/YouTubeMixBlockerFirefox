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

The three screenshots use the English renders from the sibling `YoutubeMixBlocker` checkout. The popup uses the same layout in both builds. Refresh the rendered store assets in that checkout first, then run this command from the Firefox checkout to copy the new images.

```powershell
npm run render:amo-screenshots
```

To refresh only the popup screenshot, run `npm run render:amo-screenshots -- --skip-shared-copies`.
