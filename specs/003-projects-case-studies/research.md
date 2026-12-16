# Phase 0 Research: Projects Showcase Section and Reusable Case-Study Page Template

**Branch**: `003-projects-case-studies` | **Date**: 2026-12-14 | **Spec**: [spec.md](spec.md)  
**Scope**: `US-R2-01`, `US-R2-02` (Release R2 · Activity `A03` · `FR-001`–`FR-020`, `SC-001`–`SC-007`)

---

## 1. Repository Baseline Audit (Post `SPEC-01`, `SPEC-02` & Constitution `v1.2.0`)

Direct inspection of the active repository on branch `003-projects-case-studies` establishes the following technical baseline:

- **Source directory isolation (Constitution `v1.1.0`, Principle IV)**: All deployed website files live under `src/` and are published directly to GitHub Pages by `.github/workflows/deploy-pages.yml` (`actions/upload-pages-artifact` with `path: "src"`, zero build step). `src/.nojekyll` is present at the root of `src/`, ensuring underscore-prefixed files (such as `src/projects/_template.html`) are served directly rather than stripped by Jekyll.
- **Active stylesheets (`src/css/`)**: `tokens.css`, `base.css`, `hero.css`, `about.css`, `profile.css`, `education.css`, `contact.css`, and `footer.css`.
  - `src/css/tokens.css` already centralizes the full Shadcn Dark Developer-First token set: dark surfaces (`--color-bg-base: #0b0b0d`, `--color-bg-raised: #111115`, `--color-bg-muted: #2a2a32`), foregrounds (`--color-text-primary: #f0ede8`, `--color-text-secondary: #8a8a96`, decorative `--color-text-tertiary: #4a4a56`), warm gold accent (`--color-accent: #c9a96e`, `--color-accent-dim: rgba(201, 169, 110, 0.18)`, `--color-accent-hover: #dbbf82`), and WCAG 2.2 AA semantic status tokens (`--color-status-success`, `--color-status-warning`, `--color-status-danger`, plus `-dim` tints). **Zero new tokens are required for `SPEC-03`.**
  - `src/css/base.css` owns the CSS reset, upright `Geist` + `DM Mono` defaults, `.skip-link`, `:focus-visible` (`2px solid var(--color-accent); outline-offset: 3px`), `.page` (`max-width: 75rem` / `1200px`), `.reveal-up` progressive enhancement, `prefers-reduced-motion: reduce`, and the shared `.hero__grain, .about__grain, .profile__grain, .education__grain, .contact__grain` noise overlay rule. Adding `.projects__grain` to that shared selector avoids duplicating the embedded SVG noise data-URI.
- **Active scripts (`src/js/`)**: `hero.js`, `scroll-reveal.js`, and `contact.js`. `src/js/scroll-reveal.js` automatically observes `section:not(.hero) .reveal-up, article:not(.hero) .reveal-up` — meaning `.reveal-up` elements added to `#projects` animate automatically with zero changes to `scroll-reveal.js`.
- **Active `src/index.html` section order**: `<main id="main-content">` currently renders `#hero` -> `#about` -> `#profile` -> `#education` -> `#contact`. Inserting `#projects` immediately after `#profile` and before `#education` satisfies `FR-001` and exact User Story Map (USM) ordering.
- **Live `Footer` (`#footer`) divergence already documented in `spec.md`**: In `src/index.html`, the five `Currently Available` entries inside `#footer` are already rendered as navigable anchor links (`<a class="footer__status-link" href="#...">`), while `docs/producto/PORTFOLIO_TRACEABILITY.md` still records the older `0 links` behavior and `docs/valentino_carmona_cv.pdf` path in `MIS-01`/Footer tables. `SPEC-03` will add `Projects` (`<a class="footer__status-link" href="#projects">Projects</a>`) to `Currently Available` (6 navigable links), keep 2 non-interactive `In Development` indicators (`Engineering Practices`, `Algorithms & Data Structures`), and synchronize `PORTFOLIO_TRACEABILITY.md` (`FR-017`, `FR-018`).
- **Path reconciliation**: The user prompt references legacy root-relative paths (`index.html`, `css/projects.css`, `css/case-study.css`, `projects/<slug>.html`). Under Constitution `v1.1.0`, the authoritative repository paths are `src/index.html`, `src/css/projects.css`, `src/css/case-study.css`, and `src/projects/_template.html` (served at `/`, `/css/...`, and `/projects/_template.html`).

---

## 2. External URL Verification Audit & `FR-007` Gate Findings

Inspection of all repository sources for verified external URLs yielded the following factual state:

1. **CV PDF inspection (`src/assets/valentino_carmona_cv.pdf`)**: Visual review, OCR, raw PDF `/URI` annotation extraction, and zlib-decompressed stream inspection confirmed that the PDF contains only **3 embedded links** in the header (`http://www.linkedin.com/in/valentinocarmona`, `https://valentinocarmonas.github.io/`, and `https://github.com/ValentinoCarmonaS`). **No per-project GitHub or deployment hyperlinks are embedded in the PDF.** However, the CV text explicitly confirms under `PERSONAL PROJECTS (all deployed on Render)` that `Balatro Web` (labeled `Balatro Web Migration` in the CV), `API-CRUD`, and `Real-Time Chat` have live deployments on Render.
2. **Product docs & owner-authorized EasyEat inspection (2026-12-14)**: `Engineering Portfolio` has verified URLs recorded in this repository (`https://github.com/ValentinoCarmonaS/ValentinoCarmonaS.github.io` and `https://valentinocarmonas.github.io/`). On `2026-12-14`, Valentino explicitly authorized using the GitHub MCP **exclusively** on **EasyEat** (`https://github.com/ValentinoCarmonaS/G12---GDSI`, public repository — zero other repositories queried), verifying 28 Spec Kit specifications (`specs/001-*`–`specs/028-*`), Java 21 / Spring Boot 3.3.4 / PostgreSQL / Flyway / Testcontainers / Docker / GitHub Actions CI (`mvn -B clean verify` with JaCoCo `>= 80%` line & instruction gate), and Render deployment URL `https://easyeat-frontend.onrender.com` (confirmed by Valentino for inclusion).
3. **Strict manual-input boundary for the 7 remaining projects**: Per Valentino's explicit direction (`2026-12-14`), automated GitHub MCP lookups MUST NOT be executed for the remaining 7 projects (`RoomRTC`, `PSA & PMTool`, `Balatro Clone`, `Balatro Web`, `API-CRUD`, `Real-Time Chat`, `Sokoban`).
4. **Owner resolution during `/grill-me` & `/speckit-clarify` (2026-12-13 & 2026-12-14)**: `plan.md`, `research.md`, and `quickstart.md` preserve structured fill-in slots for the 7 remaining projects' GitHub and Live Demo URLs, guarded by a **mandatory blocking Pre-Implementation Gate (`FR-007`)** so that implementation of `#projects` live cards cannot proceed until Valentino manually supplies and confirms all 7 remaining GitHub URLs and active Live Demo URLs. All exposed external URLs (all 9 `GitHub` repos and all owner-confirmed `Live Demo` URLs) MUST resolve without `404` responses; owner-confirmed Render free-tier `Live Demo` URLs remain published if temporarily sleeping/paused (`503`) during local QA, while any `404` blocks closure (zero guessed, placeholder, or `404` URLs).

---

## 3. Measured WCAG 2.2 AA Contrast Verification

All foreground/background and interactive-border pairs planned for `src/css/projects.css` and `src/css/case-study.css` were computed programmatically using WCAG 2.2 relative luminance math (including alpha compositing for `-dim` surface tints):

| Token Pair (Foreground / Background) | Measured Ratio | WCAG 2.2 AA Target | Planned Usage |
|---|---:|---|---|
| `--color-text-primary` (`#f0ede8`) on `--color-bg-base` (`#0b0b0d`) | **16.84:1** | >= 4.5:1 (PASS AAA) | Headings, Personal card titles, primary prose, links |
| `--color-text-primary` (`#f0ede8`) on `--color-bg-raised` (`#111115`) | **16.13:1** | >= 4.5:1 (PASS AAA) | Flagship card titles, case-study code blocks, panels |
| `--color-text-primary` (`#f0ede8`) on `--color-bg-muted` (`#2a2a32`) | **12.19:1** | >= 4.5:1 (PASS AAA) | Flagship stack tags, `Team` badges, `Ownership Matrix` `<thead>` headers |
| `--color-text-secondary` (`#8a8a96`) on `--color-bg-base` (`#0b0b0d`) | **5.76:1** | >= 4.5:1 (PASS AA) | Personal card summaries, metadata, default button borders (>= 3:1 UI) |
| `--color-text-secondary` (`#8a8a96`) on `--color-bg-raised` (`#111115`) | **5.52:1** | >= 4.5:1 (PASS AA) | Flagship summaries, `Case study coming soon`, default button borders on raised cards |
| `--color-text-secondary` (`#8a8a96`) on `--color-bg-muted` (`#2a2a32`) | **4.17:1** | **FAIL (< 4.5:1)** | **PROHIBITED** for readable text (e.g., never use for `<thead>` cells on `--color-bg-muted`) |
| `--color-accent` (`#c9a96e`) on `--color-bg-base` (`#0b0b0d`) | **8.79:1** | >= 4.5:1 (PASS AAA) | Section kickers, active links, `:focus-visible` outline |
| `--color-accent` (`#c9a96e`) on `--color-bg-raised` (`#111115`) | **8.42:1** | >= 4.5:1 (PASS AAA) | Published card CTA (`Read case study →`), `Flagship` tier header |
| `--color-accent` on `--color-accent-dim` over `base` / `raised` | **6.57:1 / 6.14:1** | >= 4.5:1 (PASS AA+) | `Flagship` badge, `Implemented` ownership verb badge |
| `--color-bg-base` on `--color-accent` (inverted primary CTA hover) | **8.79:1** | >= 4.5:1 (PASS AAA) | Primary action hover/focus fill on case-study top bar |
| `--color-status-success` on `--color-status-success-dim` (`raised`) | **5.45:1** | >= 4.5:1 (PASS AA) | Verified CI / coverage / passing check badges in `F05` |
| `--color-status-warning` on `--color-status-warning-dim` (`base` / `raised`) | **6.72:1 / 6.30:1** | >= 4.5:1 (PASS AA+) | Internal blueprint banner in `_template.html`, `F06` caveats |
| `--color-status-danger` on `--color-status-danger-dim` (`raised`) | **5.22:1** | >= 4.5:1 (PASS AA) | Explicit exclusion badges (`Excluded · Team-owned`) in `F04` |
| `--color-text-tertiary` (`#4a4a56`) on `--color-bg-base` | **2.25:1** | Decorative ONLY | Static card borders, section top hairlines, table row dividers only |

**Critical design guard**: Every `<thead>` inside `Ownership Matrix` tables using `--color-bg-muted` MUST use `--color-text-primary` (`12.19:1`), never `--color-text-secondary` (`4.17:1`). Every interactive external button (`GitHub`, `Live Demo`, `Video Walkthrough`) MUST use at least `--color-text-secondary` (`>= 5.52:1`) or `--color-accent` (`>= 8.42:1`) for its default border to satisfy WCAG 2.2 SC 1.4.11 (`>= 3:1`).

---

## 4. Consolidated Architectural Decisions (Resolved via `/grill-me`)

### Decision 1 — Home `#projects` Visual Architecture (`US-R2-01`, `FR-002`, `FR-003`)
- **Decision**: Adopt **Proposal A — Dual Grid Tonal + Featured Lead Card** (extended on `2026-12-14` for the 9-project catalog):
  - **Tier 1 (`Flagship Case Studies`, 5 cards)**: 2-column desktop grid (`repeat(2, minmax(0, 1fr))`), raised surface (`--color-bg-raised`), `1px` hairline border (`--rule-color`) accented with a restrained `1px` (`--rule-width`) left warm-gold border (`--color-accent`) conforming strictly to `shadcn/SKILL.md` §3.4 & §4.2, explicit mono badges (`Featured Flagship` on position #1, `Flagship` on positions #2–#5, plus `Team · 6` / `Team · 4` / `Team · 5` / `Team` / `Individual`), `--color-bg-muted` stack tags, generous padding (`--space-6`). Position #1 (**EasyEat**) retains strictly the same 6 compact card components (`FR-004`) while applying `.project-card--featured` (`grid-column: 1 / -1` on `> 900px`, with `.project-card__summary` constrained to `max-width: 72ch` for comfortable reading measure) above the balanced 2×2 grid of the other 4 flagship cards (`RoomRTC`, `Engineering Portfolio`, `PSA & PMTool`, `Balatro Clone`).
  - **Tier 2 (`Personal Backend Projects`, 4 cards)**: 2-column desktop grid (`repeat(2, minmax(0, 1fr))`), base canvas surface (`--color-bg-base`), `1px` hairline border (`--rule-color`), compact padding (`--space-5`), explicit mono badges (`Personal Backend` + `Individual`), `--color-bg-raised` stack tags.
  - Both grids collapse cleanly to `1fr` at `<= 900px` (where `.project-card--featured` resets `grid-column: auto`).
- **Rationale**: Directly mirrors `#profile`'s tonal layer hierarchy (`Layer 01` full-width crown card + 50/50 cards on `--color-bg-raised` with warm-gold emphasis vs. `Layer 02` on `--color-bg-base`), gives EasyEat unmistakable #1 visual prominence while preserving exact 2×2 symmetry for the remaining 4 Flagships and 4 Personal Backend projects, maintains non-color-only differentiation (explicit headings, distinct surface + accent geometry, distinct badge border styles: solid vs. dashed), and enables `< 30s` scanning (`SC-001`).
- **Alternatives considered**:
  - *Flagship 2×2 + Ledger Rows for Personal (Proposal B)*: Strong structural contrast, but horizontal 3-zone rows add responsive complexity across tablet breakpoints.
  - *Crown 2+2 Flagship + 2×2 Personal (Proposal C)*: Introduces unnecessary visual inequality among the 4 flagship projects.
  - *Editorial Index Stack (Proposal D)*: Excessively increases vertical Home scroll height.
  - *2×2 Flagship + 4-Column Personal Strip (Proposal E)*: Compresses personal cards to `~265px` on desktop, forcing awkward multi-line wraps.

### Decision 2 — Published vs. Unpublished Card Navigation & Zero-JS Architecture (`FR-005`, `FR-006`, `FR-020`)
- **Decision**: Implement card navigation strictly in **pure HTML5 + Vanilla CSS** with **zero `src/js/projects.js`**, using the accessible **stretched-link** pattern for published cards and a static non-navigable structure for unpublished cards:
  - **Published card (`.project-card--published`, used from `SPEC-03B` / `SPEC-04` onward)**:
    - `<article class="project-card ... project-card--published">` has `position: relative;`.
    - The explicit detail link (`<a class="project-card__cta" href="projects/<slug>.html">Read case study →</a>`) renders a `::after` pseudo-element (`content: ""; position: absolute; inset: 0; z-index: 1;`), making the entire card surface clickable via a single semantic `<a>` without nesting interactive elements.
    - Sibling external links (`GitHub`, optional `Live Demo`) live inside `.project-card__external` with `position: relative; z-index: 2;`, guaranteeing that clicking or keyboard-activating an external link triggers ONLY that external destination with zero double-navigation and clean Tab order.
    - Keyboard `:focus-visible` on `.project-card__cta` highlights the CTA clearly (and `.project-card--published:has(.project-card__cta:focus-visible)` or card border highlight provides clear spatial feedback while keeping `:focus-visible` visible on the link itself).
  - **Unpublished card (`.project-card--unpublished`, all 9 cards at close of `SPEC-03`)**:
    - Omits `.project-card__cta` completely and renders `<span class="project-card__status"><span aria-hidden="true">○</span> Case study coming soon</span>`.
    - Applies no clickable hover border shift and no `cursor: pointer`, while `.project-card__external` links (`GitHub`, conditional `Live Demo`) remain 100% active and keyboard-accessible.
- **Rationale**: Satisfies `FR-005`, `FR-006`, and `FR-020` natively without requiring JavaScript, eliminates nested-link accessibility violations, prevents 404 links across `SPEC-03` and `SPEC-04`, and reduces maintenance surface area.
- **Alternatives considered**:
  - *JS click delegation (`src/js/projects.js`)*: Breaks card-surface activation when JavaScript is disabled and requires event-target filtering logic for external links.
  - *CTA-only link without stretched surface*: Conflicts with `FR-006` ("activating either the card surface or its explicit detail call to action").

### Decision 3 — Reusable Case-Study Page Architecture & In-Page Section Index (`US-R2-02`, `FR-008`–`FR-015`)
- **Decision**: Build a shared modular stylesheet (`src/css/case-study.css`, reusing `src/css/tokens.css` and `src/css/base.css` via `../css/...`) paired with a clean **two-column documentation layout on desktop (`>= 1024px`)**:
  - **Top bar**: Full-width `.page` header strip containing the prominent return control (`← Back to Projects` -> `../index.html#projects`) and the page context badge (`Case Study`), followed by the `Overview & Context` hero header with `<h1>`, tier/collaboration badges, concise technical abstract, verified stack list, and the **redundant top action bar** (`GitHub` mandatory; `Live Demo` conditional; `Video Walkthrough` conditional).
  - **Body grid (`.cs-shell`)**:
    - Desktop (`>= 1024px`): `grid-template-columns: 14rem minmax(0, 1fr)` (`~224px` sticky left `<aside class="cs-sidebar">` containing a single-DOM `<nav class="cs-toc" aria-label="Case study sections">` wrapping `<details class="cs-toc-disclosure" open>` + fluid right `<article class="cs-content">` column). Ancestors of `.cs-sidebar` (`body`, `.cs-main`, `.cs-shell`) MUST NOT apply `overflow: hidden` so `position: sticky` remains operational.
    - Narrative prose (`.cs-prose` paragraphs, lists) is constrained to `max-width: 68ch` (`60–72ch` per `shadcn/SKILL.md` §4.5), while wide technical artifacts (`pre`, `.table-scroll`, `<figure>` diagrams, decision grids) expand cleanly to `100%` of the right column with local `overflow-x: auto` containment (`min-width: 0` on all grid/flex descendants).
    - Tablet/mobile (`< 1024px`) & cross-breakpoint resilience: Collapses to a single column with the same single-DOM `<details class="cs-toc-disclosure" open>` positioned above Block 1 (`Overview & Context`). Keeping `<summary class="cs-toc-disclosure__summary">` interactive across both desktop and mobile (without `pointer-events: none`) guarantees zero JavaScript, a single `<nav>` landmark for screen readers, single-list `<li>` maintenance when omitting optional blocks, and zero risk of the TOC getting permanently trapped closed across viewport resizes.
  - **Compact closing footer (`FR-009`)**: Sits below Block 8 (`Lessons Learned & Limitations`) inside `<footer>` with direct links to `../index.html#projects` (`← Back to Projects`) and `../index.html#contact` (`Jump to Contact →`), plus concise identity and GitHub/LinkedIn/Email links — explicitly omitting Home's `Portfolio Status` map.
- **Rationale**: Keeps long technical deep dives immediately navigable without scrolling back to the top, aligns seamlessly with the deferred Release 3 documentation navigation vision, preserves comfortable reading measure while preventing page-level overflow on wide tables/code/diagrams, and requires zero client-side JS.
- **Alternatives considered**:
  - *Single-column horizontal top jump bar*: Gives slightly more horizontal space to full-width diagrams, but forces evaluators reading deep sections (`F04`–`F06`) to scroll back up to jump between blocks.

### Decision 4 — Standalone Reference Template Path, Isolation & Dual-Variant Demonstration (`FR-013`, `FR-014`, `FR-016`)
- **Decision**: Deliver the standalone reference blueprint at **`src/projects/_template.html`** (matching `docs/producto/backlog-producto.md` `US-R2-02` and directly served via `src/.nojekyll` at `/projects/_template.html` for browser QA):
  - **Search-engine & visitor isolation**: Include `<meta name="robots" content="noindex, nofollow" />`, zero incoming links from `src/index.html` or any public navigation, and a prominent top warning-toned blueprint banner (`--color-status-warning` on `--color-status-warning-dim`, `6.72:1` contrast) stating: `Internal Structural Blueprint — SPEC-03 Reference Template (Not a Published Case Study)`.
  - **Neutral placeholder discipline**: Populate all 8 canonical blocks (`Overview & Context`, `Problem`, `Architecture`, `Ownership Matrix`, `Technical Deep Dive & Decisions`, `AI/SDD Process`, `Testing & Debugging`, `Lessons Learned & Limitations`) strictly with bracketed structural placeholders (`[Project Title]`, `[Why: real constraint placeholder]`, etc.) — zero real project names, zero fabricated metrics, zero hype copy.
  - **Dual-variant `Ownership Matrix` (`F04`) visibility**: Render **both** Variant A (Team Project Attribution Table with all 7 evidence-backed auditable verbs `Led` / `Authored` / `Implemented` / `Contributed to` / `Proposed` / `Diagnosed` / `Collaborated on` + Team Deliverables + Explicit Exclusions) and Variant B (100% Individual Solo-Ownership Block) visibly inside Block 4, each badged clearly as `Template Variant A` / `Template Variant B` with concise HTML comments instructing downstream specs (`SPEC-03B`, `SPEC-04`, `SPEC-06`, `SPEC-07`) which variant to keep.
  - **Optional / evidence-adaptive block guidance (`F03`, `F05`)**: Render Block 6 (`AI/SDD Process`, featuring `Specification Flow`, `Human-in-the-Loop Corrections`, `Verification Evidence`, plus an explicit optional `Team Coordination & Spec Handoff` sub-block for team-scale SDD cases like `EasyEat`, omitted cleanly on individual SDD cases like `Engineering Portfolio`) and Block 7 (`Testing & Debugging` with its 3 independent sub-blocks: Automated Testing & CI, Verification & QA, Step-by-Step Root-Cause Debugging) with explicit blueprint badges and HTML comments documenting exact omission rules (removing both the `<section>` AND its matching `<li>` entry in the in-page index whenever the block does not apply).
- **Rationale**: Allows every structural requirement in `FR-008`–`FR-016` and `SC-004`–`SC-005` (including both `F04` variants and mobile table/code overflow containment) to be directly verified in browser during `SPEC-03` QA without exposing placeholder content to public visitors or search engines.
- **Alternatives considered**:
  - *Commenting out Variant B in HTML*: Prevents visual and responsive verification of the solo-ownership variant during `SPEC-03`.
  - *Keeping template outside `src/`*: Prevents direct preview/QA inside the same static server and GitHub Pages environment required by `FR-016`.

### Decision 5 — Documentation & Cross-Section Continuity (`FR-017`, `FR-018`)
- **Decision**:
  - Update `src/index.html#footer`: move `Projects` from `In Development` to `Currently Available` as `<a class="footer__status-link" href="#projects">Projects</a>` (between `Engineering Profile` and `Education`, matching USM order: 6 navigable `Currently Available` links + 2 non-interactive `In Development` indicators).
  - Leave `src/index.html#about` completely unmodified (`US-R2-05` / `SPEC-05` owns linking `About` pillars once `SPEC-03B` and `SPEC-04` publish the first three flagship case studies).
  - Synchronize `docs/producto/PORTFOLIO_TRACEABILITY.md` (neutral professional Spanish): update header Scope/date, add `PROJECTS (Section 04)` and `CASE STUDY TEMPLATE (src/projects/_template.html)` decision tables, update `FOOTER` table to document the live 6 navigable links + 2 non-interactive indicators, and fix the stale `docs/valentino_carmona_cv.pdf` path note in `MIS-01`/Footer to `src/assets/valentino_carmona_cv.pdf` for consistency with `v1.1.0`.
  - Synchronize `README.md`: add `projects.css`, `case-study.css`, and `projects/_template.html` to the `src/` structure tree and check `[x] Projects` under `Sections (in progress)` (6/8 active).
- **Rationale**: Satisfies Constitutional Principle VI (continuous traceability) and `SC-006` with zero drift between the live site and SDD governance documentation.
