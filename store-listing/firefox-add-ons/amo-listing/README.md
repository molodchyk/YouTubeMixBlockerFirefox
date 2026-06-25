# AMO Listing Localization Source

This directory is the source of truth for localized Mozilla Add-ons listing metadata.

Each locale lives in its own directory:

```text
amo-listing/
  en-US/
    metadata.json
    description.md
  de/
    metadata.json
    description.md
```

`metadata.json` contains short fields:

```json
{
  "name": "YouTube Mix Blocker",
  "summary": "Blocks YouTube Mixes and cleans Mix watch URLs."
}
```

`description.md` contains the AMO long description in Markdown. Keep this source human-readable; AMO may return rendered HTML through the public API.

Use `AMO_MARKDOWN_REFERENCE.md` when formatting descriptions. AMO supports only a limited Markdown subset.

The English `en-US` description is the approved source format. Translated locale directories are generated with:

```powershell
npm run amo:locales:generate
```

That command fills missing locale sources only. It preserves existing translated files so reviewed translations are not overwritten accidentally.

To regenerate every translated locale from the current English source, run:

```powershell
npm run amo:locales:regenerate
```

Regenerated translations are machine translations and should be reviewed before publishing to AMO.

Build the AMO API payload with:

```powershell
npm run amo:listing:build
```

Validate all AMO listing locale sources with:

```powershell
npm run verify:amo-listing
```
