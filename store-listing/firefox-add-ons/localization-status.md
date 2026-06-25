# Firefox Localization Status

Last updated: 2026-06-25

## Runtime Extension UI

Status: localized.

Firefox runtime locale source:

```text
src/_locales/
```

Current Firefox runtime UI locale count: 50.

Locales:

```text
ar, bg, bn, ca, cs, da, de, el, en, es, es_419, et, fi, fil, fr, gu,
he, hi, hr, hu, id, it, ja, kn, ko, lt, lv, ml, mr, ms, nl, no, pl,
pt_BR, pt_PT, ro, ru, sk, sl, sr, sv, sw, ta, te, th, tr, uk, vi,
zh_CN, zh_TW
```

Verification command:

```powershell
npm run verify:locales
```

## AMO Listing Metadata

Status: localized source generated for all Firefox listing locales; machine translations need review before AMO upload.

AMO listing source:

```text
store-listing/firefox-add-ons/amo-listing/
```

Current source locale count: 50.

Current source locales:

```text
ar, bg, bn, ca, cs, da, de, el, en-US, es-419, es-ES, et, fi, fil,
fr, gu, he, hi, hr, hu, id, it, ja, kn, ko, lt, lv, ml, mr, ms,
nb-NO, nl, pl, pt-BR, pt-PT, ro, ru, sk, sl, sr, sv-SE, sw, ta, te,
th, tr, uk, vi, zh-CN, zh-TW
```

English source files:

```text
store-listing/firefox-add-ons/amo-listing/en-US/metadata.json
store-listing/firefox-add-ons/amo-listing/en-US/description.md
```

Generated preview payload:

```text
store-listing/firefox-add-ons/amo-listing.generated.json
```

Preview/build commands:

```powershell
npm run amo:locales:generate
npm run amo:listing:preview
npm run amo:listing:build
npm run verify:amo-listing
```

Formatting reference:

```text
store-listing/firefox-add-ons/amo-listing/AMO_MARKDOWN_REFERENCE.md
```

Use only AMO's limited Markdown subset for descriptions: bold, italic, links, abbreviations, blockquotes, code blocks, unordered lists, and ordered lists.

## Live AMO State

Source: AMO public API for `youtube-mix-blocker`, checked on 2026-06-25.

Default locale:

```text
en-US
```

Live name locales: 27.

```text
cs, de, el, en-US, es-ES, fi, fr, he, hr, hu, it, ja, ko, nl, pl,
pt-BR, pt-PT, ro, ru, sk, sl, sv-SE, tr, uk, vi, zh-CN, zh-TW
```

Live summary locales: 27.

```text
cs, de, el, en-US, es-ES, fi, fr, he, hr, hu, it, ja, ko, nl, pl,
pt-BR, pt-PT, ro, ru, sk, sl, sv-SE, tr, uk, vi, zh-CN, zh-TW
```

Live description locales: 1.

```text
en-US
```

Runtime UI locales not currently present in live AMO name/summary metadata before publishing this batch: 23.

```text
ar, bg, bn, ca, da, es-419, et, fil, gu, hi, id, kn, lt, lv, ml, mr,
ms, no, sr, sw, ta, te, th
```

These locales exist in `src/_locales/`, and source AMO listing files now exist in `store-listing/firefox-add-ons/amo-listing/`. AMO listing metadata is separate from the installed extension's runtime UI localization, so the generated payload still needs to be published through the AMO API before the live listing reaches parity.

AMO locale-code notes:

```text
Runtime no -> AMO nb-NO
Runtime sv -> AMO sv-SE
Runtime es -> AMO es-ES
Runtime pt_BR -> AMO pt-BR
Runtime pt_PT -> AMO pt-PT
Runtime zh_CN -> AMO zh-CN
Runtime zh_TW -> AMO zh-TW
```

`es-419` is generated as a source locale because it exists in the Firefox runtime UI. As of the 2026-06-25 AMO route check, `addons.mozilla.org/es-419/...` redirects to `en-US`, so AMO may not display it as a separate storefront locale even if the API accepts the metadata.

## Next Steps

1. Review representative machine-translated descriptions, especially locales with product-specific phrasing around YouTube Mix and Mix watch URLs.
2. Run `npm run amo:listing:build` and inspect `amo-listing.generated.json`.
3. Publish only after loading local credentials from `secret/amo-env.ps1`.
4. Re-check live AMO state after publishing.

Do not upload generated localized AMO descriptions until the generated translations have had a review pass.
