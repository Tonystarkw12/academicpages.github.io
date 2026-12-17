# Pages — standalone routes

One job: maintain standalone Jekyll pages and their permalinks.

## Content boundaries

- Keep professional research, projects, and research notes on the default routes.
- Put non-academic apps, home-lab experiments, social channels, and creative work on `/lab/`.
- Link to collection records instead of duplicating their full content.
- Preserve existing permalinks; add a new route only when no existing page fits.

## Inputs

- Working content: files in this directory
- Reference: `../_data/navigation.yml`, `../_config.yml`, `../_templates/page.md`

## Process

1. Copy `_templates/page.md` for a new standalone page.
2. Set `layout`, `title`, and an explicit `permalink`; reuse an existing URL rather than creating a parallel route.
3. Keep page facts here; link to collection records instead of copying them.

## Outputs

- HTML under the permalink declared in each file

## Check

`python -I _tools/links.py` reports no broken local links, and `bundle exec jekyll build` succeeds.
