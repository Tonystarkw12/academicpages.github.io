# Data — site configuration records

One job: hold structured data consumed by Jekyll templates.

## Inputs

- Working data: `navigation.yml`, `ui-text.yml`, `authors.yml`, `comments/`
- Reference: `../_config.yml`, `../_includes/masthead.html`, `../_includes/footer.html`

## Process

1. Edit the data file that owns the fact; do not copy it into templates.
2. Keep navigation URLs aligned with page and collection permalinks.
3. Preserve the schema expected by existing Liquid templates.

## Outputs

- Rendered navigation, interface text, author metadata, and comments

## Check

`bundle exec jekyll build` succeeds and navigation links resolve to active routes.
