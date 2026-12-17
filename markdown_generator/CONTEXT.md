# Markdown Generator — publication factory

One job: convert structured publication metadata into collection records.

## Inputs

- Working input: `publications.csv` or `publications.tsv`
- Reference: `publications.py`, `pubsFromBib.py`, the publication notebook
- Output destination: `../_publications/`

## Process

1. Run the generator from this directory so its relative output path resolves to `../_publications/`.
2. Review generated frontmatter and links before treating them as content.
3. Keep reusable generation logic here; keep generated records in `_publications/`.

## Outputs

- Markdown records in `_publications/`

## Check

Generated files parse as Jekyll records and appear in `/publications/` after a build.
