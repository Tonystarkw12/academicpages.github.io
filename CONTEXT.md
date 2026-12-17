# Repository Context — content library and publication pipeline

This workspace is a Jekyll content library feeding a static-site build. It is not a numbered production line: records accumulate in collections, then Jekyll renders them on every build.

## Inputs

- Working content: `_pages/`, `_portfolio/`, `_publications/`, `_posts/`
- Reference data: `_data/navigation.yml`, `_data/ui-text.yml`, `_config.yml`
- Theme factory: `_includes/`, `_layouts/`, `_sass/`, `assets/`
- Publication generator inputs: `markdown_generator/publications.csv`, `markdown_generator/publications.tsv`

## Process

1. Add or edit records in the active folders, using `_templates/` for new entries.
2. Keep navigation and cross-links consistent with public permalinks.
3. Run `python -I _tools/links.py`.
4. Preview with `bundle exec jekyll serve`, or build with `bundle exec jekyll build`.
5. Push `master` to `origin`; Cloudflare Pages deploys the result.

## Outputs

- Generated site: `_site/` (ignored, never hand-edited)
- Production URL: https://zihang.201014.xyz/
- Production overrides: `_config_pages.yml`

## Checks

- Link check exits 0 with `0 broken`.
- Clean Jekyll build exits 0.
- Active routes render; archived routes and repository-only files do not appear in `_site/`.

## Boundaries

- `_archive/` preserves inactive branches; it is excluded from Jekyll and is not an editing area.
- `_includes/`, `_layouts/`, `_sass/`, and `assets/` are the shared theme factory. Their structure is inherited from Academic Pages; this root contract is their router.
- `.repowise/`, `.zvec-grep/`, `.zcode/`, `_site_cf/`, and other tool state are generated or local-only.
