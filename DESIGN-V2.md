# Design v2: the paper (branch story-rooms)

Supersedes the GitHub-replica look of `DESIGN.md` on this branch. The replica itself is kept at `/replica/` for comparison.

## Why
The replica said everything at once (1,172 words, 63 links on one page) and nothing about the person. The owner's references, sinisterlight.com and jarmos.dev, are understood in three seconds and read for an hour: one column, a fixed section order, every list capped at four rows, depth behind a click.

## Structure (measured on the reference, built here)
- One column of 680px, centred. A sticky nav of four words: Work, Writing, Before, Story.
- The home is five sections, in this order: who (one sentence), what I'm building (4 rows), writing (4 rows, then All), before (4 rows: the career), elsewhere. 315 words, 21 links, 2.9 screens.
- A row is a name, a date on the right, and one muted line. Nothing else is a row. Anything that is not a heading, a paragraph, a row or a link is clutter.
- The story (`/storyboard/`, nine scroll scenes with a road and bridges) is a room of the site, one click deep, never the whole site.

## Type and colour
- Body: Newsreader 400 at 18px (a paper); headings Newsreader 500; Geist only for the small labels (nav, dates, bylines).
- Paper `#f7f4ee`, ink `#1c1a17`, muted `#6b665e`, rule `#d6d0c4`, one accent `#2b4acb` (focus and active only).
- One hairline between sections. No cards, boxes, shadows or pills.

## Copy
- First person, plain declaratives, the reader addressed as you. A concrete number or a failure in a title.
- Budgets: hero sentence 30 words, row line 20, title 15, sentence 20, exit 7, count 12.
- Every scene or row answers why the reader cares. Out: aphorisms, poster lines, self-praise.
- The owner's email is never printed and no mailto link exists in the HTML; contact goes through LinkedIn and X.

## Content
- Writing and Research are Astro 5 content collections (`src/content.config.ts`, markdown under `src/content/`), edited with Keystatic at `/keystatic` in dev. The 30 dev.to posts are imported with their bodies by `npm run import:devto`; each keeps a canonical link.
- The three KEYSTATIC_* secrets are optional env fields; in production Keystatic commits to `hr1juldey/portfolio`.

## Build and deploy notes
- `astro build` with the Vercel adapter writes static pages to `.vercel/output/static`; `dist/` holds only client assets. Deploy with `vercel deploy --prebuilt` from the project root, through the deploy guard, never from another project's directory.
- `scripts/sync.py` still refreshes the replica's data files; the page that reads them is `src/pages/replica/index.astro`.
- node_modules is no longer tracked on this branch; run `npm ci` before building.
