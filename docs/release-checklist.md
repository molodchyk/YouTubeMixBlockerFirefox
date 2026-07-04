# Release Checklist

## Automated Checks

Run these commands before preparing an AMO package:

```powershell
npm run build
npm run verify:locales
npm run verify:manifest
npm run verify:release
npm run check
npm run lint
```

## Firefox Package

- Build from `dist/`.
- Confirm `dist/_locales/` contains exactly the 50 Firefox runtime locales tracked in `scripts/verify-locales.mjs`.
- Upload `artifacts/youtube-mix-blocker-firefox-1.5.2.1.zip` only after rebuilding it with `npm run package`.
- Upload `artifacts/source/youtube-mix-blocker-firefox-1.5.2.1-source.zip` if AMO asks for source code.
- `npm run package` removes older AMO add-on upload/source zips before writing the latest AMO artifacts.
- Use the Firefox Add-ons notes under `store-listing/firefox-add-ons/` for AMO-specific metadata.
- Use `docs/amo-submission.md` for the current version, release notes, notes to reviewer, and upload paths.
- Upload the screenshots from `store-listing/firefox-add-ons/media/screenshots/` in filename order. AMO supports one shared screenshot image set; localize captions, not separate image files per locale.
- Run `npm run verify:amo-screenshot-captions`, then publish localized screenshot captions with `npm run amo:screenshot-captions:publish` after loading `secret/amo-env.ps1`.

## AMO Listing Metadata

- Review `store-listing/firefox-add-ons/amo-listing/en-US/description.md` before regenerating AMO listing translations.
- Run `npm run amo:locales:generate` to fill missing translated AMO listing source files. Use `npm run amo:locales:regenerate` only when intentionally replacing all generated translations from the current English source.
- Review representative translated descriptions before publishing generated AMO listing changes.
- Run `npm run amo:listing:preview` before building or publishing listing metadata.
- Run `npm run amo:listing:build` to regenerate `store-listing/firefox-add-ons/amo-listing.generated.json`.
- Run `npm run verify:amo-listing` to confirm the generated source and payload cover all 64 AMO listing locales.
- Load local AMO credentials from `secret/amo-env.ps1`, then run `npm run amo:listing:publish:dry-run`.
- Publish listing metadata with `npm run amo:listing:publish`. The local source keeps Firefox-runtime-derived locales plus AMO-only listing locales; the publish script sends the intersection of generated source locales and AMO-supported listing locale codes.
- Keep local AMO credentials under `secret/`; they must never be committed or included in release artifacts.

## Manual Firefox Checks

- Load `dist/manifest.json` as a temporary add-on in Firefox.
- Confirm the popup opens and counters render.
- Confirm Mix blocking still runs on YouTube home, search, and watch pages.
- Confirm end-of-video player wall Mix suggestions are blocked on a watch page.
- Confirm Mix watch URLs are cleaned.
- Confirm localized Firefox name, description, and popup strings with at least one Latin, one CJK, and one RTL locale.
- For `ar` and `he`, confirm the popup root has the matching `lang` value and `dir="rtl"`.
