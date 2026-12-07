# Quickstart & Acceptance Validation Guide: Realign Hero, About, and Footer (`SPEC-01`)

**Feature Branch**: `001-realign-portfolio-vision`  
**Date**: 2026-12-07  
**Plan**: [plan.md](plan.md) | **Research**: [research.md](research.md) | **Spec**: [spec.md](spec.md)

This guide defines the runnable verification protocol to confirm that every functional requirement (`FR-001`–`FR-013`), success criterion (`SC-001`–`SC-006`), backlog acceptance criterion (`CA-01`–`CA-04`), edge case, and constitutional quality gate passes once `SPEC-01` is implemented.

---

## 1. Prerequisites & Local Preview Server

The portfolio is a dependency-free static site (`HTML5`, `Vanilla CSS`, `Vanilla JS`). Serve it over local HTTP (do not test via `file://` so download headers, fonts, and network status codes match GitHub Pages behavior):

```powershell
# From repository root
python -m http.server 8080
```

Open `http://localhost:8080/` in Chrome/Edge DevTools (or inspect via Playwright).

---

## 2. Automated Static & Repository Checks (PowerShell)

Run these deterministic checks from the repository root before browser QA:

### 2.1 Asset & Deployment Marker Check (`FR-010`, Constitution IV)
```powershell
Test-Path .nojekyll
Get-Item docs/valentino_carmona_cv.pdf | Select-Object Name, Length
```
**Expected outcome**: `.nojekyll` returns `True`; `docs/valentino_carmona_cv.pdf` exists with non-zero file size (`> 0` bytes).

### 2.2 Deprecated Section, Exploratory Wording & Legacy Font Check (`SC-002`, `SC-003`, `FR-004`, `FR-005`, `FR-008`, Constitution V)
```powershell
Select-String -Path index.html, css/*.css -Pattern "Currently exploring|\bexploring\b|\bInterests\b|Selected Projects|Personal Backend Projects|EB[ +]Garamond|--font-editorial|about__interests" -CaseSensitive:$false
```
**Expected outcome**: Zero matches across `index.html` and `css/*.css` (note: word boundaries prevent false matches against `"interested"`).

### 2.3 Editorial Truthfulness & Anti-Hype Scan (`SC-006`, `FR-012`, Constitution I)
```powershell
Select-String -Path index.html -Pattern "world-class|production-grade|highly scalable|enterprise-grade|\bcomplete\b|\bperfect\b|zero technical debt|optimal complexity|\bsenior\b|\bgraduated\b|CI/CD|\b(CEFR|C1|C2|B2)\b" -CaseSensitive:$false
```
**Expected outcome**: Zero matches in `index.html` (word boundaries prevent false positives against SVG path coordinates such as `C23.227`). Manually review all updated paragraphs in `index.html` (`<head>`, `#hero`, `#about`, `#footer`) to verify clear professional English, zero fabricated metrics, and zero retroactive SDD attribution on `PSA & PMTool`, `Balatro Clone`, or `RoomRTC`.

### 2.4 Centralized Token & Hardcoded-Literal Check (Constitution V, `.agents/skills/shadcn/SKILL.md`)
```powershell
Select-String -Path css/base.css, css/hero.css, css/about.css, css/footer.css -Pattern "#[0-9a-fA-F]{3,6}"
```
**Expected outcome**: Zero matches outside SVG mask gradients (`#000` inside `mask-image` in `css/hero.css`). All colors, typography, spacing, and radii resolve through `css/tokens.css` via `var(--...)`.

---

## 3. Browser Acceptance Scenarios (`SC-001`–`SC-006`, `CA-01`–`CA-04`)

### Scenario A — First Impression & Metadata (`SC-001`, `CA-01`, `FR-001`, `FR-002`, `FR-003`)
1. Open `http://localhost:8080/` in desktop (`1440x900`, `1280x800`) and mobile (`390x844`, `360x800`) viewports.
2. Perform a timed `< 30 seconds` scan of `#hero`:
   - Confirm immediate visibility of: `Valentino Carmona`, `Backend Software Engineering` + AI-assisted development under Spec-Driven Development (`SDD`), `Computer Engineering Student · FIUBA / UBA` (in progress), and all four controls (`GitHub`, `LinkedIn`, `Email`, `Download CV`).
   - Confirm Hero staggered entrance animates smoothly without snapping and finishes crisply (`530ms` final stagger trigger `< 1s`, `~1.23s` full transition settle after the double-`rAF` single-delay fix in `js/hero.js`).
3. Inspect `<title>`, `meta[name="description"]`, `meta[property="og:title"]`, and `meta[property="og:description"]` in DevTools Elements.
4. **Expected outcome**: All 4 Hero items are clear in `< 30s`; `<title>` and meta descriptions consistently state Backend Software Engineering + AI-assisted SDD; zero clipping or horizontal overflow.

### Scenario B — About Narrative, Applied Practice & Pillars (`SC-002`, `CA-02`, `FR-004`, `FR-005`, `FR-006`)
1. Scroll to `#about` and read from top to bottom.
2. Verify:
   - Opening narrative mentions Backend Software Engineering and AI-assisted development under SDD.
   - All three pillars (`01 Understand`, `02 Design`, `03 Go Deep`) and their project evidence remain factual with zero links to unpublished case-study pages and zero retroactive SDD attribution.
   - Dedicated sub-block below pillars (`.about__practice`) uses applied human-supervised framing (`Applied Practice & Technical Focus`) and integrates all active technical focus areas (`software design`, `systems`, `protocols`, `concurrency`, `state`, `agentic AI`, `SDD`).
   - Personal Latin motto remains intact.
   - Zero standalone `Interests` section exists anywhere on the page.
3. **Expected outcome**: `0%` exploratory phrasing, `0%` standalone `Interests` references, full narrative consistency.

### Scenario C — Footer `Portfolio Status` & Identity Alignment (`SC-003`, `CA-03`, `FR-007`, `FR-008`, `FR-009`)
1. Scroll to `#footer`.
2. Inspect `.footer__status-map`:
   - Confirm `Currently Available` contains **exactly 2** read-only `<li>` items (`Hero`, `About / Engineering Identity`).
   - Confirm `In Development` contains **exactly 6** read-only `<li>` items (`Engineering Profile`, `Projects`, `Engineering Practices`, `Algorithms & Data Structures`, `Education`, `Contact`).
   - Run in DevTools Console: `document.querySelectorAll('.footer__status-map a').length` -> MUST return `0` (strictly non-interactive indicators).
   - Confirm `0` occurrences of `Selected Projects`, `Personal Backend Projects`, `Interests`, `Global Nav`, or `Footer`.
3. Confirm `.footer__discipline` matches `Hero`'s realigned positioning (`Backend Software Engineering · AI-Assisted SDD`).
4. **Expected outcome**: Exact 8-section 1:1 USM match and full Hero/Footer positioning symmetry.

### Scenario D — Direct CV Download & Link / Console Integrity (`SC-004`, `SC-005`, `CA-04`, `FR-010`)
1. Open DevTools Network and Console tabs (`Preserve log` enabled), then reload `http://localhost:8080/`.
2. Confirm `0` console errors and `0` failed (`4xx`/`5xx`) HTTP requests for all loaded stylesheets, scripts, fonts, and images (`valentino-carmona.png`, `about-identity.png`, `escudo-de-armas.png`).
3. Click `Download CV` in `#hero`, then click `Download CV` in `#footer`:
   - Confirm both trigger immediate direct download of `docs/valentino_carmona_cv.pdf` with HTTP `200`, zero language dropdowns, and valid readable PDF output.
4. Verify destination URLs and attributes of `GitHub` (`https://github.com/ValentinoCarmonaS`), `LinkedIn` (`https://www.linkedin.com/in/valentinocarmona`), and `Email` (`mailto:valencarmoon@gmail.com`) in both `#hero` and `#footer`.
   - Note Edge Case (`MIS-04`): on systems without a default mail client, `mailto:` producing no visible app launch is standard OS/browser behavior, provided `href="mailto:valencarmoon@gmail.com"` is intact.
5. **Expected outcome**: `100%` operational controls, `0` console errors, `0` broken downloads or links.

---

## 4. WCAG 2.2 AA, Responsive & Visual System Verification (`FR-013`, Constitution V)

Run the following checks in Chrome DevTools across desktop (`1280px`, `1440px`, `1920px`), tablet (`768px`), and mobile (`360px`, `390px`, `680px`):

1. **Zero Horizontal Overflow**: In DevTools Console at every viewport width above, execute:
   ```js
   document.documentElement.scrollWidth <= document.documentElement.clientWidth
   ```
   **Expected**: `true` at every viewport width (`360px` through `1920px`).
2. **Semantic Landmarks & Headings**: Confirm `<main>` wraps `#hero` and `#about`, `<footer>` wraps `#footer`, exactly one `<h1>` exists (`Valentino Carmona`), and heading order flows cleanly (`h1` -> `h2` -> `h3`) including `Portfolio Status` headings.
3. **Keyboard-Only Operability**: Press `Tab` / `Shift+Tab` from top to bottom without using a mouse:
   - Confirm every interactive link/button in `#hero` and `#footer` receives a visible `:focus-visible` gold ring (`2px solid var(--color-accent)`), activates via `Enter`, and announces a clear descriptive label.
4. **WCAG 2.2 AA Contrast**: Inspect computed foreground/background and UI-boundary contrast via DevTools Accessibility / Contrast Inspector on:
   - `.hero__credential`, `.about__pillar-evidence`, `.about__motto-text`, `.footer__status-item--available`, `.footer__status-item--dev`, `.footer__location`, `.footer__motto`, `.footer__copyright`, and `.footer__cv-btn` default border (`var(--color-text-secondary)`).
   - **Expected**: Every readable text element achieves `>= 4.5:1` (`>= 5.76:1` per [research.md](research.md)) and `.footer__cv-btn` default border achieves `>= 3:1` (`5.76:1`); `--color-text-tertiary` appears only on decorative borders/rules.
5. **Target Sizes**: Confirm `.hero__link`, `.hero__cv-btn`, `.footer__link`, and `.footer__cv-btn` achieve `>= 24x24px` effective hit targets on desktop (`1280px`–`1920px`, WCAG 2.2 AA 2.5.8) and `>= 44x44px` effective touch targets on mobile (`390x844`).
6. **Reduced Motion**: Enable `Emulate CSS media feature prefers-reduced-motion: reduce` in DevTools Rendering tab and reload:
   - **Expected**: All `.reveal-up` elements render immediately at `opacity: 1` with `transform: none` and zero animation flicker.
7. **Shadcn Visual Conformance**: Confirm computed `font-family` on `h1`–`h3` resolves to `Geist` (`font-style: normal`), monospace labels resolve to `DM Mono`, buttons have `4px` radius (`--radius-sm`), and `.about__media` has `6px` radius (`--radius-md`).

---

## 5. Documentation & Traceability Closure Check (`FR-011`, Constitution VI)

Before marking `SPEC-01` complete:
1. Inspect `docs/producto/PORTFOLIO_TRACEABILITY.md`:
   - Header reflects `HERO · ABOUT · FOOTER` and current date (`2026-12-07`).
   - `DEP-02` reflects the realigned Hero statement and `.about__practice` sub-block (no stale `"Intereses actuales"` wording).
   - `MIS-01` documents direct single-file download of `docs/valentino_carmona_cv.pdf` matching live `index.html`.
   - `DEP-04` factual note accurately states `.hero__scroll` does not currently exist (still `EN_ESPERA` for `US-R4-01`).
   - Section 3 includes `HERO` (`700ms` single-delay animation, updated statement & CV), `ABOUT`, `FOOTER` (new table), and `SISTEMA VISUAL GLOBAL` (marking the `SPEC-01` migration block completed), logging all `SPEC-01` decisions (positioning, `Interests` removal, 8-section `Footer`, `Geist` + radii migration, WCAG 2.2 AA contrast & `.footer__cv-btn` border remediation, semantic landmarks, `js/hero.js` fix).
2. Inspect `README.md`:
   - Opening positioning aligns with Backend Software Engineering + AI-assisted SDD.
   - Directory tree reflects actual files (`.nojekyll`, `css/footer.css`, `img/escudo-de-armas.png`, single `docs/valentino_carmona_cv.pdf`).
   - Design section reflects `Shadcn Dark Developer-First` (`Geist` + `DM Mono`).
   - Section checklist matches the exact 8 active USM sections.
   - No stale references to `_en`/`_es` CV files remain.
