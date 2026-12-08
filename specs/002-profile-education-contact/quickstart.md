# Quickstart & Acceptance Validation Guide: Engineering Profile, Education, and Contact (`SPEC-02`)

**Feature Branch**: `002-profile-education-contact`  
**Date**: 2026-12-08  
**Plan**: [plan.md](plan.md) | **Research**: [research.md](research.md) | **Spec**: [spec.md](spec.md)

This guide defines the runnable verification protocol to prove that every functional requirement (`FR-001`–`FR-017`), success criterion (`SC-001`–`SC-007`), backlog acceptance criterion (`US-R1-02` `CA-01`–`CA-03`, `US-R1-03` `CA-01`–`CA-03`, `US-R1-04` `CA-01`–`CA-02`), edge case, and constitutional quality gate passes once `SPEC-02` is implemented.

---

## 1. Prerequisites & Local Preview Server

Serve the static site over `http://localhost` (a secure context required by `navigator.clipboard.writeText()` so Clipboard API behavior matches GitHub Pages HTTPS):

```powershell
# From repository root
python -m http.server 8080
```

Open `http://localhost:8080/` in Chrome/Edge DevTools (or inspect via Playwright).

---

## 2. Automated Static & Repository Checks (PowerShell)

Run these deterministic checks from the repository root before browser QA:

### 2.1 New Modular Files Presence Check
```powershell
Test-Path css/profile.css, css/education.css, css/contact.css, js/contact.js
```
**Expected outcome**: All four return `True`.

### 2.2 Editorial Truthfulness, Anti-Hype & Prohibited Claims Scan (`SC-003`, `SC-007`, `FR-004`, `FR-007`, `FR-009`, `FR-012`, `FR-016`)
```powershell
Select-String -Path index.html -Pattern "world-class|production-grade|highly scalable|enterprise-grade|\bcomplete\b|\bperfect\b|zero technical debt|optimal complexity|\bsenior\b|\bgraduated\b|CI/CD|\b(CEFR|A1|A2|B1|B2|C1|C2|IELTS|TOEFL|Cambridge|expert|intermediate|advanced|beginner)\b|<form|<input|<textarea|Formspree|tel:" -CaseSensitive:$false
```
**Expected outcome**: Zero matches in `index.html` (manually confirm no SVG path data false positives and verify zero personal phone numbers appear anywhere in `index.html`).

### 2.3 Curated Inventory & Low-Signal Filler Exclusion Check (`SC-001`, `SC-002`, `FR-002`, `FR-005`)
```powershell
$profileHtml = (Get-Content index.html -Raw) -replace '(?s).*?(<section[^>]*id="profile".*?</section>).*','$1'
$profileHtml -match 'Spec Kit'
$profileHtml -match 'HTTP/HTTPS|Postman|Codecov|Cucumber|Lean Inception|RoomRTC|PSA|PMTool|Balatro|Sokoban|API-CRUD|Real-Time Chat|<a\s|<progress|<meter|%'
```
**Expected outcome**: First command returns `True` (`Spec Kit` present inside `#profile`); second command returns `False` (zero low-signal filler, zero premature project citations, zero links, zero meters/percentages inside `#profile`).

### 2.4 Centralized Token & Hardcoded-Literal Check (Constitution V, `.agents/skills/shadcn/SKILL.md`)
```powershell
Select-String -Path css/profile.css, css/education.css, css/contact.css -Pattern "#[0-9a-fA-F]{3,6}|rgb\(|rgba\(|hsl\("
```
**Expected outcome**: Zero matches in `css/profile.css`, `css/education.css`, and `css/contact.css` (all visual primitives resolve strictly via `var(--...)` from `css/tokens.css`).

### 2.5 Prohibited Deprecated API Check (`js/contact.js`)
```powershell
Select-String -Path js/contact.js -Pattern "execCommand"
```
**Expected outcome**: Zero matches (graceful direct manual-copy fallback only).

---

## 3. Browser Acceptance Scenarios (`SC-001`–`SC-007`)

### Scenario A — Section Reading Order & `Engineering Profile` (`SC-001`, `SC-002`, `FR-001`–`FR-006`)
1. Open `http://localhost:8080/` on desktop (`1440x900`) and mobile (`390x844`).
2. Verify DOM order inside `<main id="main-content">` via DevTools Console:
   ```js
   Array.from(document.querySelectorAll('#main-content > section')).map(s => s.id)
   ```
   **Expected**: `["hero", "about", "profile", "education", "contact"]`.
3. Perform a timed `< 45 seconds` scan of `#profile`:
   - Confirm two-layer Backend Layer-Cake Bento: **Core Backend** (`Backend & APIs` full-width crown + `Databases` & `Languages` paired `50/50`) followed by **Supporting Depth** (`Systems & Networking`, `Software Engineering & SDD`, `Tooling & Testing` in 3 columns).
   - Confirm all 6 domains present strictly the approved curated inventory (`FR-002`) and one concise applied engineering judgment sentence (`FR-004`).
   - Inside `Databases` and `Languages`, verify `Project Experience` (`PostgreSQL`, `MongoDB`, `SQL`, `Relational & NoSQL Modeling`; `Java`, `Python`, `JavaScript`, `Rust`) and `Academic Familiarity` (`Neo4j`, `Cassandra`; `Go`, `C/C++`, `Smalltalk`, `Assembly`) are clearly separated by explicit text sub-headings, spatial columns/dividers, and solid vs. dashed tag styles (`FR-003`).
   - Run in Console: `document.querySelectorAll('#profile a, #profile progress, #profile meter').length` -> MUST return `0`.

### Scenario B — `Education` Academic & Language Transparency (`SC-003`, `FR-007`–`FR-009`)
1. Scroll to `#education`.
2. Verify:
   - University formation shows `Computer Engineering`, `FIUBA / UBA` (`Faculty of Engineering, University of Buenos Aires`), and explicit status `2022 – Present · In progress` — zero graduation claims, zero completion percentage, zero corporate work history.
   - Foundations block concisely summarizes the 5 core engineering pillars (`Software Design`, `Algorithms & Data Structures (ADTs)`, `Databases`, `Systems`, `Software Engineering`) — zero exhaustive course list and zero LeetCode metrics.
   - `Languages` panel displays `Spanish` (`Native`) and factual observable `English` usage (daily reading/audiovisual without subtitles, daily programming in English, functional writing & conversation in active practice, explicitly noting no official international certification exam) — zero CEFR claims.

### Scenario C — `Contact` Differential Value & Native Static Controls (`SC-004`, `FR-010`–`FR-012`)
1. Scroll to `#contact`.
2. Perform a timed `< 20 seconds` scan of the left logistics brief (`<dl>`):
   - Confirm immediate clarity of all 4 items: Early Career availability, target roles (`Intern`, `Junior / Entry-Level`, `New Grad` across Backend / SWE / AI-assisted SDD), location & modality (`Buenos Aires, Argentina · UTC-3`; remote LATAM/international + hybrid/onsite in Buenos Aires), preferred channel (`Email` formal / `LinkedIn` quick outreach), and response time (`24 to 48 business hours`).
3. Verify outreach panel controls and exclusions:
   - Plainly visible email text `valencarmoon@gmail.com`.
   - `Send Email` link has `href="mailto:valencarmoon@gmail.com"`.
   - `LinkedIn` link has `href="https://www.linkedin.com/in/valentinocarmona"`, `target="_blank"`, `rel="noopener noreferrer"`.
   - Run in Console: `document.querySelectorAll('#contact form, #contact a[href*="github.com"], #contact a[download], #contact a[href^="tel:"]').length` -> MUST return `0`.

### Scenario D — Quick-Copy Email Behavior & Edge Cases (`SC-005`, `FR-011`)
1. **Standard clipboard-enabled copy**:
   - Click `Copy email` (and repeat via keyboard `Tab` + `Enter`/`Space`).
   - **Expected**: Clipboard holds exact string `valencarmoon@gmail.com`; button updates immediately (`data-copy-state="copied"`, text `"Email copied"`); `#contact-copy-status` (`role="status"`, `aria-live="polite"`) displays confirmation; after `~2.5s`, button and status reset cleanly to idle (`"Copy email"`, empty status).
2. **Rapid repeated activations**:
   - Click `Copy email` 4 times rapidly within 1 second.
   - **Expected**: Zero stacked/duplicated messages; timer restarts cleanly on each click; control resets cleanly `~2.5s` after the final click with zero console errors.
3. **Clipboard-restricted / denied fallback**:
   - In DevTools Console (or Playwright with clipboard permission denied / mocked rejection), override clipboard temporarily:
     ```js
     Object.defineProperty(navigator, 'clipboard', { value: { writeText: () => Promise.reject(new Error('Denied')) }, configurable: true });
     ```
   - Click `Copy email`.
   - **Expected**: `0` uncaught errors or console errors; visible email text is selected when supported; button enters `data-copy-state="fallback"` (`"Copy manually"`); `#contact-copy-status` announces `"Automatic copy unavailable. Select and copy valencarmoon@gmail.com above, or use Send Email."` and remains visible persistently (does not auto-clear after 5 seconds) until the next user activation or page reload; `Send Email` and `LinkedIn` remain fully operational.
4. **Progressive enhancement (JS disabled)**:
   - Inspect static `index.html` (or disable JavaScript in DevTools): confirm `#contact-copy-btn` carries the `hidden` attribute in static HTML (so zero dead buttons appear without JS) while `valencarmoon@gmail.com`, `Send Email`, and `LinkedIn` remain visible and functional, and confirm `js/contact.js` reveals `button.hidden = false` when JS is active.

### Scenario E — Footer `Portfolio Status` & Link/Console Integrity (`SC-006`, `SC-007`, `FR-014`)
1. Scroll to `#footer` and run in DevTools Console:
   ```js
   ({
     available: Array.from(document.querySelectorAll('.footer__status-item--available')).map(el => el.textContent.trim()),
     inDev: Array.from(document.querySelectorAll('.footer__status-item--dev')).map(el => el.textContent.trim()),
     linksInStatus: document.querySelectorAll('.footer__status-map a').length
   })
   ```
   **Expected**:
   - `available`: 5 items (`Hero`, `About / Engineering Identity`, `Engineering Profile`, `Education`, `Contact`).
   - `inDev`: 3 items (`Projects`, `Engineering Practices`, `Algorithms & Data Structures`).
   - `linksInStatus`: `0`.
2. Reload page with DevTools Network + Console (`Preserve log`) and scroll top-to-bottom:
   - **Expected**: `0` console errors, `0` uncaught promise rejections, `0` failed (`4xx`/`5xx`) HTTP requests.

---

## 4. WCAG 2.2 AA, Responsive & Visual System Verification (`SC-007`, `FR-017`, Constitution V)

Run across desktop (`1280px`, `1440px`, `1920px`), tablet (`768px`, `900px`), and mobile (`360px`, `390px`, `680px`):

1. **Zero Horizontal Overflow**:
   ```js
   document.documentElement.scrollWidth <= document.documentElement.clientWidth
   ```
   **Expected**: `true` at every viewport width from `360px` through `1920px`.
2. **Heading Outline, Landmarks & Valid ARIA**:
   - Confirm `<main id="main-content">` wraps `#hero`, `#about`, `#profile`, `#education`, `#contact`; `<footer>` wraps `#footer`.
   - Confirm exactly one `<h1>` on page and valid descending heading hierarchy (`h1` -> `h2` -> `h3` -> `h4` -> `h5`, zero skipped levels).
   - Confirm zero prohibited `aria-labelledby` attributes on generic `<div>` or `<span>` elements (`.profile__tier` carries `role="group"`, and `#contact-email-value` carries no `aria-labelledby`).
3. **Scroll-Reveal Mobile Visibility Check**:
   - At `390x844` and `360x800`, scroll steadily from `#hero` to `#footer` and verify every `.reveal-up` element inside `#profile`, `#education`, and `#contact` reaches `.is-visible` (`opacity: 1`) with no card stuck invisible.
4. **WCAG 2.2 AA Contrast**:
   - Inspect computed foreground/background and interactive border contrast in DevTools on:
     - `.profile__tag--project` (`12.19:1`), `.profile__tag--academic` (`5.52:1` text & dashed border on raised), `.profile__tag--supporting` (`16.13:1`), `.profile__subtier-label--academic` (`5.52:1`).
     - `.education__status` (`6.16:1` alpha-composited on raised), `.education__institution`, `.education__summary`, `.education__lang-facts` (`>= 5.52:1`).
     - `.contact__copy-btn` default border (`5.76:1`), `.contact__copy-btn[data-copy-state="copied"]` (`6.60:1` alpha-composited on base), `.contact__copy-status` copied (`8.42:1` on raised) and fallback (`16.13:1` on raised), `.contact__action--primary` (`8.42:1`) and `--secondary` (`5.52:1`).
5. **Keyboard-Only Navigation & Hit Targets**:
   - Tab through `#contact` controls (`Copy email`, `Send Email`, `LinkedIn`): verify visible `:focus-visible` gold ring (`2px solid var(--color-accent)`), `Enter`/`Space` activation, descriptive accessible names, and `>= 44px` height (`getBoundingClientRect().height >= 44`) on all three controls.
6. **Reduced Motion**:
   - Enable `prefers-reduced-motion: reduce` in DevTools Rendering tab and reload: confirm all `.reveal-up` blocks render immediately at `opacity: 1` with `transform: none`.
7. **Shadcn Conformance**:
   - Confirm `Geist` (upright) on headings/body, `DM Mono` on kickers/tags/controls, `6px` (`--radius-md`) on cards/panels, `4px` (`--radius-sm`) on tags/buttons/inset boxes, crisp `1px` hairlines, zero diffuse shadows.

---

## 5. Documentation & Traceability Closure Check (`SC-006`, `FR-015`, Constitution VI)

Before marking `SPEC-02` complete:
1. **`docs/producto/PORTFOLIO_TRACEABILITY.md`**:
   - Header reflects Release R1 end state (`HERO · ABOUT · ENGINEERING PROFILE · EDUCATION · CONTACT · FOOTER`) and updated date.
   - `DEP-03 -- CONTACT` is marked `RESUELTO` with full implementation details and explicit exclusion of Formspree/forms/phone/duplicate CTAs.
   - Section 3 includes design decision tables for `ENGINEERING PROFILE`, `EDUCATION`, and `CONTACT`, updated `FOOTER` (`5` available / `3` in development), and explicitly records the deferred extended technical view (`Documentation UI with Persistent Sidebar Navigation` -> Release 3 / `SPEC-08`).
2. **`docs/producto/evidencia-y-reglas.md`**:
   - `Spec Kit` appears under `Tooling & Testing` (`Experiencia práctica`), while all other rows and items in the master verified inventory remain intact.
3. **`README.md`**:
   - Directory tree lists `css/profile.css`, `css/education.css`, `css/contact.css`, and `js/contact.js`.
   - `Sections (in progress)` checklist marks all 5 Release R1 sections (`Hero`, `About / Engineering Identity`, `Engineering Profile`, `Education`, `Contact`) checked and leaves the 3 remaining sections unchecked.
