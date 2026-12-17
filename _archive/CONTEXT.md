# Archive — inactive branches

This directory preserves features that are not part of the active site. Jekyll excludes it; nothing here is a live source file. Restore only with the configuration and references listed below.

## Shelves

| Shelf | Contents | Restore requirements |
|---|---|---|
| `talks/` | Talks pages and layout, talk generator, talk map, scraper workflow | Re-add `talks` collection/defaults, `talkmap_link`, and workflow paths; add `_talks/` records |
| `json-cv/` | JSON CV data, converter, and CV-only theme files | Add a JSON CV page/layout, restore `site.data.cv`, re-enable `layout/json_cv` import |
| `demo-pages/` | Upstream template demonstration pages | Copy desired page back to `_pages/` and add navigation if needed |
| `upstream/` | Original Academic Pages README | Reference only; project README lives at repository root |
| `duplicates/` | Byte-identical root copy of `images/证件照.jpg` | Active image already lives in `images/` |

## Rules

- Never link to archived files from active content.
- Restore a branch as one change: files, configuration, data, and references together.
- Keep archive reasons factual; do not duplicate active content here.
