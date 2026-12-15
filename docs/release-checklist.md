# Release Checklist

## Automated Checks

Build and verify the release artifacts.

```powershell
npm ci
npm run package
npm run check
```

## Firefox Package

- Build from `dist/`.
- Confirm `dist/_locales/` contains the 69 current Firefox runtime catalogs tracked in `src/platform/firefox/locales.js`.
- Use only the add-on ZIP and reviewer source ZIP named for the version in `package.json`.
- Rebuild the extracted reviewer source with `npm ci` and `npm run build` and compare its `dist/` with the upload ZIP.
- Use the Firefox Add-ons notes under `store-listing/firefox-add-ons/` for AMO-specific metadata.
- Use `docs/amo-submission.md` for the current version, release notes, notes to reviewer, and upload paths.
- Upload the screenshots from `store-listing/firefox-add-ons/media/screenshots/` in filename order. AMO uses a shared image set with localized captions.
- Run `npm run verify:amo-screenshot-captions`, then publish localized screenshot captions with `npm run amo:screenshot-captions:publish` after loading `secret/amo-env.ps1`.

## AMO Listing Metadata

- Review `store-listing/firefox-add-ons/amo-listing/en-US/description.md` before regenerating AMO listing translations.
- Run `npm run amo:locales:generate` to fill missing translated AMO listing source files. Use `npm run amo:locales:regenerate` only when intentionally replacing all generated translations from the current English source.
- Review representative translated descriptions before publishing generated AMO listing changes.
- Run `npm run amo:listing:preview` before building or publishing listing metadata.
- Run `npm run amo:listing:build` to regenerate `store-listing/firefox-add-ons/amo-listing.generated.json`.
- Run `npm run verify:amo-listing` to confirm the generated names, summaries and descriptions match the source across all 64 AMO listing locales. Neither this command nor `npm run check` rewrites your listing drafts.
- Load local AMO credentials from `secret/amo-env.ps1`, then run `npm run amo:listing:publish:dry-run`.
- Publish listing metadata with `npm run amo:listing:publish`. The local source keeps Firefox-runtime-derived locales plus AMO-only listing locales; the publish script sends the intersection of generated source locales and AMO-supported listing locale codes.
- Keep local AMO credentials under `secret/`; they must never be committed or included in release artifacts.

## Localized blocking modes

- Save a custom rule so all three mode buttons are visible. Check the popup and settings at 320 and 360 CSS pixels, then at the normal desktop width.
- In Spanish for Spain and Latin America, check that **Estricto** and **Personalizado** stay whole. **Solo limpiar enlaces** can wrap at spaces. A button can move to a new row when needed.
- Switch modes with the keyboard. Check that focus stays visible, the selected button is clear and the layout stays stable. Repeat in a right-to-left language and with touch controls.
- Inspect the words as well as the box sizes. A split word can fit inside a button without triggering a horizontal overflow check.

## Manual Firefox Checks

- Load `dist/manifest.json` as a temporary add-on in Firefox.
- Confirm the popup opens and counters render.
- Confirm Mix blocking still runs on YouTube home, search, and watch pages.
- Confirm end-of-video player wall Mix suggestions are blocked on a watch page.
- Confirm Mix watch URLs are cleaned.
- Confirm localized Firefox name, description, and popup strings with at least one Latin, one CJK, and one RTL locale.
- For `ar` and `he`, confirm the popup root has the matching `lang` value and `dir="rtl"`.
- Verify that the current signed AMO release keeps its counters and preferences when upgraded with the same add-on ID.
- Exercise the manual and timed pauses, Blur and Hide, and the standalone Autoplay switch.
- Verify a prepared settings lock after a force-install and a new force-install with administrator-supplied values.
- Exercise the mobile popup and settings in Firefox for Android at `https://m.youtube.com/`. Confirm the site stays on the mobile host.
- Compare a song and a Mix with the same three radio links. Check the duration and thumbnail loading states, the removal of an explicit marker, the active queue and a numbered playlist.
- Check Show, Blur and Hide on mobile thumbnails and verify the player is unchanged. Check the recovered watch link keeps its mobile host and start time.
- Check a new install and an upgrade. Revoke mobile access in the test profile and verify the popup asks for just that site on click. Cancel once, then allow access and choose when to reload.
