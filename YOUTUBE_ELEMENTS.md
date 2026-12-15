# YouTube Elements Notes

This file records observed YouTube DOM shapes that matter for Mix blocking. YouTube changes markup often, so selectors should stay as narrow and behavior-based as possible.

## Mix URL Signal

Mix links are detected by URL query parameters containing `list=RD...`.

Examples:

- `/watch?v=VIDEO_ID&list=RDVIDEO_ID&start_radio=1`
- `/watch?v=VIDEO_ID&list=RDCLAK5...&start_radio=1`

Non-Mix playlist/course links can contain other list prefixes and must not be blocked:

- `/watch?v=VIDEO_ID&list=PL...`
- `/playlist?list=PL...`

## Mobile search and watch recommendations

On 15 December 2026 a signed-out search for “Misty Erroll Garner” on `m.youtube.com` showed the same video and `list=RD<video>&start_radio=1` on all three actions of two different results. Both had a thumbnail link, an extra tap target and a title link inside `ytm-media-item`. The two cards were siblings in the same results section.

| Card | Observed markup | Expected result |
| --- | --- | --- |
| Individual song | `ytm-video-with-context-renderer`, `.media-item-headline`, duration inside `ytm-thumbnail-cover` | Keep visible while the image, duration or links change. |
| Automatic Mix | `ytm-compact-radio-renderer`, `yt-collections-stack`, `.radioBottomOverlayHost` | Hide the radio card when its surface is enabled. |

Use the renderer and radio overlay independently of the title language. Restrict thumbnail treatments to browsing cards. On a watch page, recommendations can sit below the player inside `ytm-single-column-watch-next-results-renderer`. Keep playback queue rows and the player intact.

## Home / Recommendations Grid

Observed empty slot after blocking:

```html
<ytd-rich-item-renderer>
  <div id="content" class="style-scope ytd-rich-item-renderer"></div>
</ytd-rich-item-renderer>
```

Observed XPath:

```text
/html/body/ytd-app/.../ytd-rich-grid-renderer/div[5]/ytd-rich-item-renderer[2]/div
```

Notes:

- The useful removable container is the parent `ytd-rich-item-renderer`, not the direct `#content` div.
- When a Mix link sits inside both `yt-lockup-view-model` and `ytd-rich-item-renderer`, target the outer `ytd-rich-item-renderer` on the home grid. Removing only the inner lockup can leave a blank rich-grid slot.
- On the home grid, soft-collapse the outer `ytd-rich-item-renderer` with `display: none` instead of removing it. Hard removal can make YouTube refill/re-render the grid and repeatedly reintroduce the same Mix cards.
- Count each `videoId|listId` Mix key once per page view. YouTube can reintroduce the same recommendation during feed refill, and repeated hiding should not inflate counters.
- Empty `#content` divs can leave visible grid gaps if the parent slot remains.
- An empty direct `#content` can belong to a loading card that YouTube will fill in place. Keep the shell attached.
- YouTube's home `#contents` currently behaves as a wrapping flex container. Full-width nodes such as `ytd-rich-section-renderer` shelves can sit between small batches of `ytd-rich-item-renderer` cards. If a Mix is hidden before one of those full-width boundaries, later rich items cannot naturally wrap upward past the shelf.
- Preserve the DOM order and the computed flex order of cards and shelves. Earlier flex ordering moved ready cards while thumbnails and previews loaded.
- Leave hollow shells produced by other extensions attached so YouTube can manage the grid.

Observed non-Mix course card:

```html
<ytd-rich-item-renderer>
  <div id="content">
    <yt-lockup-view-model>
      <a href="/watch?v=LIJ_G-LU_Qg&list=PLfIJKC1ud8ghW6bJq2lN-cAuElyF4hpvR">
      ...
      <div class="ytBadgeShapeText">4 Lektionen</div>
    </yt-lockup-view-model>
  </div>
</ytd-rich-item-renderer>
```

This is a course/playlist item, not a YouTube Mix, because the list prefix is `PL`, not `RD`.

## Watch Page Sidebar

Observed newer sidebar Mix card container:

```html
<yt-lockup-view-model class="ytd-item-section-renderer lockup ytLockupViewModelWrapper">
  ...
  <a href="/watch?v=VIDEO_ID&list=RDVIDEO_ID&start_radio=1&rv=VIDEO_ID">
  ...
  <badge-shape>
    <div class="ytBadgeShapeText">Mix</div>
  </badge-shape>
</yt-lockup-view-model>
```

Notes:

- `yt-lockup-view-model` is a targeted removable container for sidebar Mix cards.
- Broad heuristic removal is disabled on `/watch` pages to avoid removing the main video UI.

## Older Renderer Containers

Known targeted containers:

- `ytd-rich-item-renderer`
- `ytd-video-renderer`
- `ytd-compact-video-renderer`
- `ytd-grid-video-renderer`
- `yt-lockup-view-model`

These should be preferred over broad ancestor climbing because they represent YouTube item/card boundaries.
