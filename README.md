# Academic Pages — Zihang Zhou

周子航的 NMR × AI 学术主页。Jekyll + Academic Pages 定制，Cloudflare Pages 自动部署。

## Project Layout

| Path | Purpose |
|---|---|
| `_pages/` | Home, CV, archive indexes, standalone pages |
| `_portfolio/` | Project records |
| `_publications/` | Publication records |
| `_posts/` | Blog posts |
| `_data/` | Navigation, UI text, comments |
| `_includes/`, `_layouts/`, `_sass/`, `assets/` | Theme factory |
| `markdown_generator/` | Publication Markdown generator |
| `_templates/` | Blank content templates |
| `_tools/` | Repository checks |
| `_archive/` | Inactive branches, excluded from builds |

Task routing lives in [AGENTS.md](AGENTS.md); content and deployment flow lives in [CONTEXT.md](CONTEXT.md).

## Local Development

```bash
bundle install
bundle exec jekyll serve
```

Open http://localhost:4000/. Build output goes to `_site/` and is ignored by Git.

## Add Content

```bash
cp _templates/page.md _pages/new-page.md
cp _templates/portfolio.md _portfolio/new-project.md
cp _templates/publication.md _publications/new-publication.md
cp _templates/post.md _posts/2026-12-09-new-post.md
```

Use an explicit, stable permalink for pages and publications. Collection records are rendered automatically.

## Content Boundaries

- Default routes are professional: research, engineering projects, and research notes.
- Non-academic apps, home-lab experiments, social channels, and creative work live under `/lab/`.
- Set `track: professional|personal` in portfolio and post frontmatter; existing permalinks must stay unchanged.
- `_pages/CONTEXT.md`, `_portfolio/CONTEXT.md`, and `_posts/CONTEXT.md` define the routing rules.

## Validate

```bash
python -I _tools/links.py
bundle exec jekyll build
```

Confirm new records appear in their archive indexes and that no repository-only files appear in `_site/`.

## Deploy

Live site: https://zihang.201014.xyz/.

Push `master` to `origin` to trigger Cloudflare Pages. `_config_pages.yml` supplies the production URL and empty baseurl. Do not edit `_site/` or `_site_cf/` by hand.

## Archive Policy

Inactive features move to `_archive/` with their restoration requirements recorded in [_archive/CONTEXT.md](_archive/CONTEXT.md). Archive content is preserved, never silently deleted.

The original upstream Academic Pages README is preserved at `_archive/upstream/README.academicpages.md`.
