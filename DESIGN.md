---
name: hr1juldey portfolio
description: A faithful GitHub profile-page replica — Primer light/dark tokens, system typography, and one authored motion moment.
colors:
  canvas: "#ffffff"
  canvas-subtle: "#f6f8fa"
  border: "#d0d7de"
  border-muted: "#d8dee4"
  fg: "#1f2328"
  fg-muted: "#59636e"
  fg-subtle: "#818b98"
  accent: "#0969da"
  accent-hover: "#0550ae"
  success: "#1a7f37"
  merged-purple: "#8250df"
  danger: "#cf222e"
  header-bar: "#24292f"
  neutral-overlay: "#afb8c133"
  calendar-empty: "#ebedf0"
  calendar-green-1: "#9be9a8"
  calendar-green-2: "#40c463"
  calendar-green-3: "#30a14e"
  calendar-green-4: "#216e39"
  tab-underline: "#fd8c73"
  selection: "#b6d7ff"
typography:
  body:
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", "Noto Sans", Helvetica, Arial, sans-serif'
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.5
  profile-name:
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", "Noto Sans", Helvetica, Arial, sans-serif'
    fontSize: "26px"
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: "-0.02em"
  login-name:
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", "Noto Sans", Helvetica, Arial, sans-serif'
    fontSize: "20px"
    fontWeight: 300
    lineHeight: "24px"
  headline:
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", "Noto Sans", Helvetica, Arial, sans-serif'
    fontSize: "24px"
    fontWeight: 600
  title:
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", "Noto Sans", Helvetica, Arial, sans-serif'
    fontSize: "16px"
    fontWeight: 600
  prose:
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", "Noto Sans", Helvetica, Arial, sans-serif'
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.6
  meta-label:
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", "Noto Sans", Helvetica, Arial, sans-serif'
    fontSize: "12px"
    fontWeight: 400
  mono:
    fontFamily: 'ui-monospace, SFMono-Regular, "SF Mono", Menlo, Consolas, "Liberation Mono", monospace'
rounded:
  control: "6px"
  cell: "2px"
  pill: "16px"
  counter: "10px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "32px"
components:
  header-bar:
    backgroundColor: "{colors.header-bar}"
    textColor: "#ffffffcc"
    padding: "12px 16px"
  follow-button:
    backgroundColor: "{colors.canvas-subtle}"
    textColor: "{colors.fg}"
    rounded: "{rounded.control}"
    padding: "5px 16px"
  search-field:
    backgroundColor: "#ffffff10"
    textColor: "#ffffff"
    rounded: "{rounded.control}"
    padding: "5px 12px"
  tab-active:
    textColor: "{colors.fg}"
    rounded: "6px 6px 0 0"
    padding: "8px 16px"
  pinned-card:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.fg-muted}"
    rounded: "{rounded.control}"
    padding: "16px"
  calendar-cell:
    backgroundColor: "{colors.calendar-empty}"
    rounded: "{rounded.cell}"
    size: "10px"
  readme-card:
    backgroundColor: "{colors.canvas}"
    rounded: "{rounded.control}"
---

# Design System: hr1juldey portfolio

## Overview

**Creative North Star: "The Public Record"**

The site is a single page that presents itself as a GitHub profile page — the one interface the audience already trusts and reads without instruction. There is no hero, no personal narrative layout, no custom art direction; the owner pinned the world in his own words on 2026-12-05 ("just make it look like a GitHub page normal GitHub profile page don't apply your mind"), and the build honors it by copying rather than interpreting. Familiarity is the design's entire power: a visitor believes the content because the container is the container they already believe.

Everything is drawn in the Primer vocabulary, both themes: a dark header bar with mark, breadcrumb and search; a 296px round-avatar profile sidebar; a sticky tab row with a coral active underline; a 3×2 pinned-repo card grid; a 53-week contribution calendar; a contribution activity list; and a README card set in GitHub's markdown-body typography. The system stack does the typographic work — no webfont is ever loaded — and depth is carried by 1px hairline borders, not shadows. Exactly one motion moment is authored: the contribution calendar's staggered cell entrance.

**Key Characteristics:**

- Faithful GitHub Primer replica, light and dark themes toggled from the header, `color-scheme` declared per theme.
- System font stack as identity; ui-monospace for code fragments; no webfonts.
- 1px hairline borders and tonal fills carry all structure; shadows only as hover response.
- Octicon-style inline SVGs (16px, `fill: currentColor`) — no icon fonts, no icon packages.
- One authored motion moment: staggered calendar cell entrance (0.45s, 14ms/week stagger).
- README prose measure capped at 720px (≈75ch); themed `::selection` and thin themed scrollbars.
- `prefers-reduced-motion: reduce` disables every animation and transition.

## Colors

The palette is Primer's, verbatim: near-grays for structure, one blue for interaction, one coral reserved for a single underline, and a five-step data-viz green for the calendar.

### Primary
- **Primer Link Blue** (#0969da): every link, the `:focus-visible` outline, and footer nav links. Interaction color only — never a fill. Dark twin is a lifted blue carried in the sidecar.

### Secondary
- **Active Tab Coral** (#fd8c73): the 2px underline on the active profile tab. Appears exactly once per view and ignores the theme switch.
- **Merged Pull Purple** (#8250df): the merged-PR octicon in the activity list.
- **Open State Green** (#1a7f37): the open-PR octicon in the activity list.
- **Danger Red** (#cf222e): defined in the token block as Primer's danger state; not currently used on the page. Carry it if you build a state that needs it — do not invent another red.

### Tertiary
- **Calendar Green scale** (#ebedf0 → #9be9a8 → #40c463 → #30a14e → #216e39): the 5-level contribution-density scale. Zero-contribution cells use the empty tone; the four greens map to 1–3, 4–7, 8–12, 13+ contributions. The dark theme runs the same scale in darker, more saturated greens (sidecar).

### Neutral
- **Page White** (#ffffff): page and card background. Dark twin is GitHub's near-black canvas.
- **Subtle Wash** (#f6f8fa): secondary button fill, table header rows, hover background for the follow button.
- **Hairline Border** (#d0d7de): the 1px border on every card, table cell, tab row bottom, README h2 rule, and footer top.
- **Muted Hairline** (#d8dee4): header bottom border and avatar ring — borders that must recede further.
- **Primer Ink** (#1f2328): primary text.
- **Muted Ink** (#59636e): secondary text — card descriptions, meta rows, calendar legend.
- **Subtle Ink** (#818b98): scrollbar thumb and the quietest labels.
- **Header Ink Bar** (#24292f): the always-dark app header background in light theme (near-black in dark theme); header text is white at ~80% opacity.
- **Hover Overlay** (rgba #afb8c133): the translucent wash behind tab and nav hovers.
- **Selection Blue** (#b6d7ff): `::selection` background; the dark twin is a translucent accent blue.

### Named Rules
**The Two Themes Rule.** Every color above is a light/dark pair authored together in `src/pages/index.astro` (`:root` and `:root[data-theme="dark"]`). The frontmatter carries the light value as canonical; the dark partner for each token lives in `.impeccable/design.json` under `extensions.colorMeta.<token>.darkValue`. Change one member of a pair, change both. `color-scheme` is declared per theme so form controls and scrollbars follow.

**The One Coral Rule.** The coral tab underline is the only decorative accent on the page and appears exactly once. It is theme-independent. Do not reuse it anywhere else, and do not introduce a second decorative accent.

## Typography

**Display Font:** the system stack (`-apple-system, BlinkMacSystemFont, "Segoe UI", "Noto Sans", Helvetica, Arial, sans-serif`)
**Body Font:** the same system stack — one family for everything.
**Label/Mono Font:** `ui-monospace, SFMono-Regular, "SF Mono", Menlo, Consolas, "Liberation Mono", monospace` for code/path fragments (e.g. the `.md` suffix in the README card header).

**Character:** The type is invisible on purpose. It is the reader's own OS voice, so nothing competes with the content — the identity comes from sizes, weights, and GitHub's exact hierarchy, not from a face. Titles at 600 weight, UI at 14px, reading surface at 16px.

### Hierarchy
- **Profile name** (600, 26px, line-height 1.25, letter-spacing -0.02em): the sidebar h1 — the largest type on the page.
- **Login** (300, 20px, line-height 24px): the muted handle line directly under the name; the page's only light-weight type.
- **Headline** (600, 24px): README markdown `h2`, padded-bottom 0.3em with a 1px hairline rule beneath and 1.5em top margin — GitHub's markdown-body heading anatomy.
- **Title** (600, 16px): section headings ("Pinned", "2,845 contributions…", "Contribution activity") and repo names inside cards.
- **Body** (400, 14px, line-height 1.5): all UI chrome — meta rows, tab labels, activity entries, header.
- **Prose** (400, 16px, line-height 1.6): README paragraphs and lists, capped at a 720px max-width (≈75ch). Tables run to 920px and scroll horizontally.
- **Label** (400, 12px): card descriptions, card meta ("Public" badge, language line), activity meta, footer. Calendar months sit at 10px and day labels at 9px — the only sub-12px type, unique to the calendar.

### Named Rules
**The System Stack Rule.** Never load a webfont, never add a display face. The OS stack is the identity; a loaded font would break the replica contract instantly.
**The Two Densities Rule.** UI chrome is 14px; the reading surface (README prose) is 16px/1.6. Do not blur the two — the density difference is what marks the README as a document rather than chrome.
**The 75ch Rule.** README paragraphs and lists cap at 720px max-width. On viewports under 680px the cap lifts and padding drops to 20px, but the measure discipline stays for any new reading surface.

## Layout

A 1280px max-width container centers everything, with 32px outer padding (16px on small screens). Inside it, one grid: a fixed **296px profile sidebar** plus a fluid main column, separated by a 32px gutter. The sidebar holds the round 296px avatar, name, login, bio, badge row, full-width follow button, and octicon meta rows; the main column holds the tab row, pinned grid, calendar, activity, and README card. At 1010px and below the grid collapses to a single column, the avatar shrinks to 160px, and the follow button goes full-width.

The pinned grid is three columns (six cards, 2 rows), stepping down to two at 1160px and one at 680px, with 16px gaps. Two sticky layers: the dark header bar sticks at `top: 0` (z 20), and the tab row sticks at `top: 57px` (z 20 → 10) over the page background so it owns the scroll. Responsive trimming: header nav links hide at 820px, the search field hides at 680px, the README body padding drops from 32px to 20px at 680px, and the footer disclosure un-rights itself at 760px. The contribution calendar is horizontally scrollable inside its card (`overflow-x: auto`) rather than compressing.

Spacing rhythm is GitHub's: 4px between icon and label, 8px inside card headers, 16px between cards and card padding, 24px between main sections, 32px at the page top and README body padding.

## Elevation & Depth

The system is flat at rest. Structure is drawn with 1px hairline borders and tonal fills (`Page White` cards on the page background, `Subtle Wash` table headers) — no resting shadows, no gradients. The one exception is a whisper under the sidebar avatar (a 1px ambient shadow so the circle doesn't dissolve into light backgrounds).

Depth appears only as a response to state: a pinned card on hover gains the layered hover shadow and a 1px lift. Calendar cells use a 1px inset `outline` (not a shadow, not a border) to keep cells crisp at 10px, and hover promotes that outline to 2px muted ink.

### Shadow Vocabulary
- **Card hover lift** (`box-shadow: 0 1px 3px rgba(31,35,40,.1), 0 12px 32px rgba(66,74,89,.16)`): pinned-card hover only, paired with `translateY(-1px)` and a border-color shift; the dark theme runs a heavier pair (sidecar).
- **Avatar rest** (`box-shadow: 0 1px 2px rgba(0,0,0,.04)`): the only resting shadow on the page, under the 296px avatar.

### Named Rules
**The Border-Is-Elevation Rule.** Surfaces are flat at rest; a 1px hairline border separates every structure. Shadows may appear only as hover response on interactive cards. If you feel the need for a resting shadow or gradient, the answer is a border or a tonal fill.

## Shapes

Softly rectangular controls on a flat field, with circles reserved for identity and data. Standard controls (buttons, search field, cards, icon buttons, tab tops) take the 6px Primer control radius. Calendar cells take 2px — near-square so the 10px cells read as data, not UI. Pills are fully rounded language: the "Public" repo badge (16px radius) and the tab counter (10px radius). The two avatars are perfect circles: 296px in the sidebar, 32px in the header. The active tab underline is a 2px-high, 2px-radius bar inset 8px from the tab's left and right edges.

## Components

For each component, lead with a short character line, then shape, color assignment, states, and distinctive behavior.

### Buttons
- **Shape:** Primer control radius (6px)
- **Secondary (the only real button):** the follow button — `Subtle Wash` background, 1px `Hairline Border`, 5px 16px padding, 500 weight, full sidebar width; hover tightens the border to muted ink and shifts the background a step; `:focus-visible` gets the 2px accent outline.
- **Icon button:** the header theme toggle — 32×32 transparent grid square, 6px radius, muted white icon; hover washes with the translucent white overlay.
- **Note:** no primary filled button exists on this page. Do not invent one; GitHub reserves filled blue for destructive/primary actions, and this page has none.

### Cards / Containers
Three card species share one anatomy — 1px hairline border, 6px radius, `Page White` background:
- **Pinned repo card:** 16px padding, repo name (Title, 16px/600) with repo octicon and a "Public" pill badge, 12px/1.5 muted description, language line with a 10px colored dot (Python `#3572A5`). Hover lifts (shadow + 1px translate + border shift); the whole card is a hover surface, the name link is the click target.
- **Contribution calendar card:** 16px padding; h2 with the total in full ink; scrollable grid; right-aligned legend with the 5-step scale and a "Learn how we count contributions" link.
- **README card:** the document species — 8px 16px header strip (book octicon, `hr1juldey/README.md` path with mono `.md`) above a 1px rule, then the markdown-body at 32px padding / 720px measure.

### Inputs / Fields
- **Header search:** translucent white (`#ffffff10`) on the dark bar, 1px translucent border, 6px radius, 5px 12px padding, 16px search octicon, white input text with a muted placeholder, and a 3px-radius kbd hint ("/"). `:focus-within` — not focus — shifts the border to link blue. Submits to github.com/search.

### Navigation
- **Header nav:** 500-weight links with 5px 10px padding and 6px radius on the dark bar; hover applies the white overlay wash and full-white text. External items carry the 12px external-link octicon arrow.
- **Profile tabs:** 8px 16px padding, top corners rounded (6px 6px 0 0), 14px; hover applies the neutral overlay; active adds 600 weight, the 2px coral underline, and a 10px counter pill where counted. The row is sticky and owns the page's horizontal rule while scrolling.
- **Footer:** 12px muted text, accent-blue links, right-aligned 440px disclosure line that stacks left at 760px.

### Contribution Calendar (signature component)
53 week-columns × 7 rows of 10px cells with 3px gaps, a 32px day-label gutter, and absolutely-positioned 10px month labels spaced ≥4 weeks apart. Each cell: 2px radius, 1px inset outline, a background from the 5-step green scale by contribution bucket (0, 1–3, 4–7, 8–12, 13+), and a native `title` tooltip. Hover promotes the outline to 2px muted ink and lifts the cell's z-index. On load, cells enter with `cellIn` — 0.45s, `cubic-bezier(.16,1,.3,1)`, opacity 0→1 and scale .6→1 — staggered 14ms per week column via a `--d` custom property, so the year sweeps in left-to-right over ~0.75s. Legend cells do not animate. `prefers-reduced-motion: reduce` disables the entrance (and every other animation/transition on the page) and renders cells fully opaque at rest.

**The One Motion Moment Rule.** The calendar's staggered entrance is the only authored motion on the page. Everything else moves only as state feedback, ≤0.18s ease (theme swap, hovers). Do not add scroll animations, reveals, or parallax; they would break the "this is just GitHub" contract.

## Do's and Don'ts

### Do:
- **Do** copy Primer values verbatim from this file and treat github.com as the reference render — when unsure, match GitHub, don't interpret it.
- **Do** author every color as a light/dark pair with `color-scheme` declared per theme, and keep the frontmatter light value and the sidecar dark twin in sync.
- **Do** use inline octicon-style SVGs at 16px with `fill: currentColor`; let them inherit ink color.
- **Do** keep links one hop: full URLs out to the public artifact, always in link blue.
- **Do** honor `prefers-reduced-motion: reduce` by disabling all animation and transition.
- **Do** cap reading-surface prose at 720px and keep UI chrome at 14px against it.
- **Do** theme the `::selection` and thin scrollbars — the details that sell the replica.
- **Do** keep the follow button full-width in the sidebar (max 296px; 100% on stacked mobile).

### Don't:
- **Don't** add a hero section, illustration, gradient, or portfolio-template layout — the bespoke-portfolio direction is the confirmed anti-reference.
- **Don't** load a webfont or add a display face; the system stack is the identity.
- **Don't** use link blue as a fill for large areas — links, focus rings, and footer nav only.
- **Don't** introduce a second decorative accent, or reuse the coral anywhere but the active tab underline.
- **Don't** put resting shadows on surfaces; a 1px border or tonal fill is the structural device.
- **Don't** animate anything beyond state transitions (≤0.18s) and the calendar's single staggered entrance.
- **Don't** add a filled primary button — the page's only button is GitHub's secondary style.
