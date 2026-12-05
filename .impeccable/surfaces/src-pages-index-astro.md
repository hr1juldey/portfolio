---
version: 1
slug: "src-pages-index-astro"
primary_target: "src/pages/index.astro"
related_targets: []
---

# Surface brief — index.astro (personal portfolio)

Scope: single page, the whole site. Visitor mode: Experience (portfolio showcase), but the visual world is owner-pinned and total.

Audience: engineers and technical recruiters. Job: enumerate current projects, read a measured number per project, reach the artifact in one click. Proof: live GitHub data (contribution calendar, PR states), public repo links, benchmark ledgers. Constraints: public truth ledger in PRODUCT.md; Shrutam excluded; no invented claims.

## Direction contract

THESIS: the page is his GitHub profile page, rebuilt as a standalone site — the live public record presented in the one interface every visitor already trusts. It refuses the bespoke-portfolio template entirely; there is no hero, no personal narrative layout, no custom art direction.

OWN-WORLD: GitHub Primer, both themes. Header bar with mark and search, profile sidebar (round avatar, name, login, bio, badges, meta rows), sticky tab row, pinned-repo card grid, contribution calendar card, activity list, and a rendered README card in GitHub's markdown-body typography (system stack, 65-75ch measure). Removing all content still leaves something recognizable as github.com.

STORY: the visitor lands on what is indistinguishable from github.com/hr1juldey and reads it exactly as they read a GitHub profile: graph first (2,845 contributions), pinned cards next (Drishyam, HistoGate, Chintak, ctx-gateway, VerifAI, avatar-engine), then the README that lists everything current with numbers and one-click links. They believe it because every number resolves to a public artifact; they act by clicking through or emailing.

FIRST VIEWPORT: GitHub header (32-56px) above the profile head: 296px round avatar at left, name, login, bio, badges, and meta rows in the sidebar; main column opens with the tab row, then the six pinned repo cards in a 2-3 column grid. No other content competes; the contribution calendar peeks at the fold.

FORM: seed: none (pinned). Owner's words, 2026-12-05: "just make it look like a GitHub page normal GitHub profile page don't apply your mind" and "for the design system you just copy the design system of my GitHub profile."

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance.
