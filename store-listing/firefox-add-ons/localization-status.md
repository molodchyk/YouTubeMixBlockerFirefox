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

Status: localized source generated for all Firefox listing locales; AMO-supported subset published.

AMO listing source:

```text
store-listing/firefox-add-ons/amo-listing/
```

Current source locale count: 64.

Current source locales:

```text
ar, bg, bn, ca, cs, da, de, dsb, el, en-CA, en-GB, en-US, es-419,
es-AR, es-CL, es-ES, es-MX, et, fi, fil, fr, fur, fy-NL, gu, he, hi,
hr, hsb, hu, ia, id, it, ja, ka, kab, kn, ko, lt, lv, ml, mr, ms,
nb-NO, nl, nn-NO, pl, pt-BR, pt-PT, ro, ru, sk, sl, sq, sr, sv-SE,
sw, ta, te, th, tr, uk, vi, zh-CN, zh-TW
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

Live name locales: 43.

```text
cs, de, dsb, el, en-CA, en-GB, en-US, es-AR, es-CL, es-ES, es-MX,
fi, fr, fur, fy-NL, he, hr, hsb, hu, ia, it, ja, ka, kab, ko, nb-NO,
nl, nn-NO, pl, pt-BR, pt-PT, ro, ru, sk, sl, sq, sr, sv-SE, tr, uk,
vi, zh-CN, zh-TW
```

Live summary locales: 43.

```text
cs, de, dsb, el, en-CA, en-GB, en-US, es-AR, es-CL, es-ES, es-MX,
fi, fr, fur, fy-NL, he, hr, hsb, hu, ia, it, ja, ka, kab, ko, nb-NO,
nl, nn-NO, pl, pt-BR, pt-PT, ro, ru, sk, sl, sq, sr, sv-SE, tr, uk,
vi, zh-CN, zh-TW
```

Live description locales: 43.

```text
cs, de, dsb, el, en-CA, en-GB, en-US, es-AR, es-CL, es-ES, es-MX,
fi, fr, fur, fy-NL, he, hr, hsb, hu, ia, it, ja, ka, kab, ko, nb-NO,
nl, nn-NO, pl, pt-BR, pt-PT, ro, ru, sk, sl, sq, sr, sv-SE, tr, uk,
vi, zh-CN, zh-TW
```

Runtime UI locales with generated source that AMO does not currently accept for listing metadata: 21.

```text
ar, bg, bn, ca, da, es-419, et, fil, gu, hi, id, kn, lt, lv, ml, mr,
ms, sw, ta, te, th
```

These locales exist in `src/_locales/`, and source AMO listing files exist in `store-listing/firefox-add-ons/amo-listing/`. AMO listing metadata is separate from the installed extension's runtime UI localization, and AMO currently accepts a different set of storefront locale codes than the extension runtime supports.

AMO API publish support checked on 2026-06-25: AMO rejected unsupported locale codes such as `ar` for listing metadata. The publish script therefore sends the intersection of generated source locales and AMO-supported locale codes.

Runtime-overlap AMO source locales currently published:

```text
cs, de, el, en-US, es-ES, fi, fr, he, hr, hu, it, ja, ko, nb-NO, nl,
pl, pt-BR, pt-PT, ro, ru, sk, sl, sr, sv-SE, tr, uk, vi, zh-CN, zh-TW
```

AMO-only listing locales currently published but not present in the Firefox runtime UI:

```text
dsb, en-CA, en-GB, es-AR, es-CL, es-MX, fur, fy-NL, hsb, ia, ka, kab,
nn-NO, sq
```

The remaining generated source locales stay in the repository so they can be published if AMO adds support for those locale codes later. The AMO-only locale codes above are listing-only; users in those locales still get the extension UI in Firefox's fallback locale unless runtime translations are added separately.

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

`es-419` is generated as a source locale because it exists in the Firefox runtime UI. As of the 2026-06-25 AMO route check, `addons.mozilla.org/es-419/...` redirects to `en-US`, and the AMO API rejects unsupported locale codes when publishing listing metadata.

## Next Steps

1. Review additional machine-translated descriptions over time, especially locales with product-specific phrasing around YouTube Mix and Mix watch URLs.
2. Keep generated source locales that AMO does not currently accept, so they can be published if AMO adds support later.
3. Consider AMO-only listing locales separately from Firefox runtime UI locales.
4. Re-check live AMO state after future publishing runs.

Use `npm run amo:listing:publish` after loading `secret/amo-env.ps1` to republish the AMO-supported listing subset.
