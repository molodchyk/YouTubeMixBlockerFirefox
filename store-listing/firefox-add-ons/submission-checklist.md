# Firefox Add-ons Submission Checklist

Upload package:

`artifacts/youtube-mix-blocker-firefox-1.5.2.1.zip`

Upload source code:

`artifacts/source/youtube-mix-blocker-firefox-1.5.2.1-source.zip`

AMO path:

https://addons.mozilla.org/en-US/developers/addon/submit/distribution

Recommended choices:

- Distribution: On this site.
- Platforms: Firefox Desktop. Android can be left disabled unless you want to test and support it explicitly.
- License: GPL-3.0-only.
- Source code required: No, unless AMO asks for it. The submitted JavaScript is readable and not minified or obfuscated.
- Privacy policy: Use `PRIVACY.md`.
- Support email: `molodchykr@gmail.com`.
- Support website: `https://github.com/molodchyk/YouTubeMixBlockerFirefox/issues`.
- Categories: Photos, Music & Videos; Search Tools; Privacy & Security.
- Screenshots: upload the three files under `store-listing/firefox-add-ons/media/screenshots/` in filename order. AMO uses one shared image set for the listing; captions can be localized separately.
- Current version release notes and reviewer notes: `docs/amo-submission.md`.
- Full field-by-field listing copy: `amo-listing-fields.md`.
- Source code question: Yes, because `scripts/build-content.mjs` combines/processes source files into the submitted Firefox build.
- Source package build instructions: `AMO_SOURCE_README.md`.

Validation commands already configured:

```powershell
npm run check
npm run lint
npm run package
```

First-submission notes:

- Manifest V3 Firefox submissions need a stable `browser_specific_settings.gecko.id`.
- New Firefox extensions submitted after November 3, 2025 need `browser_specific_settings.gecko.data_collection_permissions`.
- This package uses `required: ["none"]` because the extension does not collect or transmit data.
