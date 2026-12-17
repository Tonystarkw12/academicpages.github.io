# Posts — blog records

One job: maintain dated blog posts.

## Inputs

- Working content: `YYYY-MM-DD-slug.md` in this directory
- Reference: `../_templates/post.md`, `../_config.yml`, `../_layouts/single.html`

## Process

1. Copy `_templates/post.md` to a dated filename.
2. Set the publication `date`, bilingual `title`, a concise `excerpt`, and `track: professional|personal`.
3. Keep durable explanations in the post; link to external artifacts instead of copying them.
4. Preserve an existing permalink when adding categories or changing a post's track.
5. `/year-archive/` lists professional notes only; personal-lab posts remain accessible from `/lab/` and their original URLs.

## Outputs

- Post pages and the `/year-archive/` blog index

## Check

The post appears in `/year-archive/` and opens after `bundle exec jekyll build`.
