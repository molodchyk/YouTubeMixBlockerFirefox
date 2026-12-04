# Firefox Add-ons Submission Checklist

Upload package:

`artifacts/youtube-mix-blocker-firefox-1.6.2.zip`

Upload source code:

`artifacts/source/youtube-mix-blocker-firefox-1.6.2-source.zip`

AMO path:

https://addons.mozilla.org/en-US/developers/addon/submit/distribution

Recommended choices:

- Distribution: On this site.
- Verify the targeted Firefox Desktop and Android versions using the release checklist.
- License: GPL-3.0-only.
- Include the reviewer source ZIP because the add-on package contains esbuild bundles.
- Privacy policy: Use `PRIVACY.md`.
- Support email: `molodchykr@gmail.com`.
- Support website: `https://github.com/molodchyk/YouTubeMixBlockerFirefox/issues`.
- Categories: Photos, Music & Videos; Search Tools; Privacy & Security.
- Upload the three files under `store-listing/firefox-add-ons/media/screenshots/` in filename order and use the localized captions.
- Current version release notes and reviewer notes: `docs/amo-submission.md`.
- Full field-by-field listing copy: `amo-listing-fields.md`.
- Source package build instructions: `AMO_SOURCE_README.md`.

Validation commands already configured:

```powershell
npm run package
npm run check
```

First-submission notes:

- Manifest V3 Firefox submissions need a stable `browser_specific_settings.gecko.id`.
- New Firefox extensions submitted after November 3, 2025 need `browser_specific_settings.gecko.data_collection_permissions`.
- This package uses `required: ["none"]` because the extension does not collect or transmit data.
