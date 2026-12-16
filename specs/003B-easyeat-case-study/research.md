# Phase 0 Research: EasyEat Deep Case Study (`SPEC-03B`)

**Branch**: `003B-easyeat-case-study` | **Date**: 2026-12-15 | **Spec**: [spec.md](spec.md)  
**Scope**: `US-R2-06` (Release R2 · Sprint 002 · Activities `A03`, `A04` · Flagship Case Study #1 · `FR-001`–`FR-018` including `FR-014a`, `SC-001`–`SC-007`)

---

## 1. Repository Baseline & `SPEC-03` Blocking Prerequisite Audit

Direct inspection of the active repository (`003B-easyeat-case-study`) and `specs/003-projects-case-studies/` establishes the exact architectural baseline:

- **Blocking Prerequisite (`SPEC-03` Implementation)**: `003-projects-case-studies` (`SPEC-03`) is fully specified, planned, and broken into tasks on branch `003-projects-case-studies`, and its Constitution `v1.2.0` alignment is present on this branch (`commit 5ec8189`). However, `src/index.html#projects`, `src/css/projects.css`, `src/css/case-study.css`, and `src/projects/_template.html` are **not yet implemented** in `src/`. Executing `SPEC-03B` implementation is strictly blocked until `SPEC-03` merges those foundational artifacts into the target integration branch (`dev/sprint/002`).
- **Source Isolation & Path Reconciliation (Constitution `v1.2.0`, Principle IV)**: All deployed website files live under `src/` and deploy directly to GitHub Pages via `.github/workflows/deploy-pages.yml` (`path: "src"`, zero build step, `src/.nojekyll` enabled). Authoritative repository paths for `SPEC-03B` are:
  - `src/projects/easyeat.html` *(new — served at `/projects/easyeat.html`)*
  - `src/css/case-study.css` *(created in `SPEC-03`, extended cleanly in `SPEC-03B` for reusable diagram & conditional demo-credentials/quick-copy primitives)*
  - `src/js/case-study-copy.js` *(new — reusable progressive quick-copy module loaded with `defer` only on case-study pages that expose demo credentials)*
  - `src/index.html` *(surgical update to EasyEat featured card #1 inside `#projects` only — zero edits to `#about`, `#profile`, `#footer`, or the 8 remaining project cards)*
  - `docs/producto/PORTFOLIO_TRACEABILITY.md` & `README.md` *(documentation synchronization)*
- **Existing Design Tokens (`src/css/tokens.css`)**: All required dark developer-first surfaces (`--color-bg-base`, `--color-bg-raised`, `--color-bg-muted`), foregrounds (`--color-text-primary`, `--color-text-secondary`, decorative `--color-text-tertiary`), warm-gold accents (`--color-accent`, `--color-accent-dim`, `--color-accent-hover`), WCAG 2.2 AA semantic status tokens (`--color-status-success`, `--color-status-warning`, `--color-status-danger` + `-dim` variants), typography (`Geist` + `DM Mono`), spacing, and radii (`--radius-sm: 4px`, `--radius-md: 6px`) are already centralized. **Zero new tokens are required in `src/css/tokens.css`.**
- **Existing Quick-Copy Reference Pattern (`src/js/contact.js` & `src/css/contact.css`)**: `#contact` establishes the portfolio's verified zero-dependency clipboard pattern: button starts with HTML `hidden` attribute (preventing dead buttons when JS is disabled), revealed on DOM init, uses `navigator.clipboard.writeText` with a monotonic sequence counter to prevent race conditions, announces updates via `aria-live="polite"` with a `requestAnimationFrame` clear-and-set tick, auto-resets after `2500ms`, and falls back to visible text selection + persistent manual-copy guidance when clipboard API/permissions are unavailable (zero deprecated `document.execCommand`). `SPEC-03B` replicates this exact resilience contract in a multi-button reusable module (`src/js/case-study-copy.js`) without modifying `src/js/contact.js`.

---

## 2. Direct Source Audit of `ValentinoCarmonaS/G12---GDSI` (`main`) & `presentacion-barcelo`

Owner-authorized inspection of `https://github.com/ValentinoCarmonaS/G12---GDSI` (`main` branch, frozen strictly to merged specs `001`–`028` and excluding unmerged branch `029`) and `https://github.com/ValentinoCarmonaS/presentacion-barcelo` (`main` branch) verified every technical artifact referenced in this plan:

### 2.1 Complete 28-Specification Ownership Partition (`001`–`028`, `F04`)
Every single merged specification from `001` to `028` is accounted for with zero gaps, zero overlaps, and zero teammate personal identifiers:
- **Valentino — Leadership & Spec Authorship**: Led 6-person FIUBA GDSI Scrum/SDD team across 9 weekly sprints (6 coding + 3 documentation) under `.specify/memory/constitution.md` (`v2.1.1`, ratified `2026-10-06`, amended `2026-11-21`); authored all **28 Spec Kit specifications (`001`–`028`)** from `specify` through `tasktoissues`.
- **Valentino — Implemented / Co-Implemented (18 specs)**:
  - `001`, `002` — Collaborative authentication, password recovery & role route guards (`Collaborated on`)
  - `003`, `008`, `011` — Multi-tenant diner profile, establishment catalog & dietary/allergen filters (`Implemented`)
  - `005`, `006`, `013`, `019` — Chef dish management, recipe food-cost engine, critical stock pause & KDS active preparation queue (`Implemented`)
  - `014`, `018` — Mercado Pago Checkout Pro (`PaymentGatewayPort`), fail-closed `x-signature` webhook verification, idempotency & active-reservation conflict handling (`Implemented`)
  - `017`, `023`, `028` — Docker/Render/Neon deployment (`017`), staff access control & admin BI analytics (`023`), cross-cutting query/cache latency optimization (`028`) (`Implemented`)
  - `024`, `025`, `026`, `027` — Role-scoped UI theme architecture & WCAG 2.2 AA redesigns preserving API contracts and Vitest suites (`Implemented`)
- **Teammates — Explicitly Excluded from Valentino's Solo Implementation Claims (10 specs)**:
  - `004` (RBAC staff & inventory), `007` (admin dish approval & pricing), `009` (shopping cart), `010` (operational schedules), `012` (diner pickup slots), `015` (checkout stock deduction), `016` (payment confirmation receipts & branding), `020` (counter ready-orders dispatch board), `021` (live tracking delay adjustment), `022` (4-digit oral anti-fraud PIN delivery).
- **Arithmetic Check**: `18 + 10 = 28` merged specs (`001`–`028`); unmerged branch `029` excluded completely.

### 2.2 Verifiable Source for Excerpt 1 — Backend Security Contract (`FR-011`)
- **Source file**: `easyeat/backend/src/main/java/com/easyeat/order/service/WebhookSignatureValidator.java` (`main`, SHA `613efff161b6e5b6399d71e27add3c8898a3dc62`, lines 18–92).
- **Verified facts in source**:
  - Rejects blank `x-signature` header or missing `MERCADOPAGO_WEBHOOK_SECRET` fail-closed (`return false`).
  - Enforces a `MAX_TIME_DIFF_SECONDS = 300` (5-minute) replay window (`INV-08`), normalizing millisecond timestamps (`> 10_000_000_000L`) to seconds.
  - Builds Mercado Pago's signed manifest (`id:<data.id>;request-id:<x-request-id>;ts:<ts>;`) and verifies `HmacSHA256` in constant time via `MessageDigest.isEqual(...)`.
- **Supporting files verified for prose in Decision #2**:
  - `easyeat/backend/src/main/java/com/easyeat/order/service/PaymentGatewayPort.java` (`main`, SHA `fc699b185ae6da11d437b8f52e8e5ee11d40bbf7`) — hexagonal port interface using Java 21 `record` contracts (`CreatePreferenceCommand`, `PreferenceResult`, `GatewayPaymentResult`, `WebhookPayload`).
  - `easyeat/backend/src/main/java/com/easyeat/order/service/PaymentWebhookService.java` (`main`, SHA `21dcb6d9823bb4bb25e8bcb51fcb4344dfc3415a`) — `@Transactional` idempotency state machine (`ALREADY_CONFIRMED_STATUSES`, `PROTECTED_FROM_NEGATIVE_WEBHOOK`).
- **Authorship framing nuance (owner-aligned via `/grill-me`)**: Present the excerpt explicitly as the **SDD-specified and human-audited fail-closed Mercado Pago webhook invariant (`INV-08`, Spec `018`)** rather than claiming manual hand-typing of every Java line — keeping `F03` and `OWNERSHIP_FIRST` 100% transparent.

### 2.3 Verifiable Source for Excerpt 2 — `CI` Pipeline & JaCoCo `>= 80%` `BUNDLE` Gate (`FR-013`)
- **Source file A**: `.github/workflows/ci.yml` (`main`, SHA `1e87241fe5ee530c817546781d7860c94910c347`)
  - Triggers on `push` / `pull_request` to `main` (pure `CI`, zero deployment steps).
  - `backend-checks`: JDK 21 (`temurin`) -> `mvn -B clean verify` in `easyeat/backend`.
  - `frontend-checks`: Node 20 -> `npm ci`, `npm run lint --if-present`, `npm test --if-present`, `npm run build` in `easyeat/frontend`.
- **Source file B**: `easyeat/backend/pom.xml` (`main`, SHA `62283a360d58d294ce380949b858d6a3bd45e182`, lines 186–213)
  - Spring Boot `3.3.4`, Java `21`, PostgreSQL + Flyway, Caffeine (`com.github.ben-manes.caffeine:caffeine` for caching & rate limiting), Testcontainers `1.21.4` (`postgresql`, `junit-jupiter`), JaCoCo `0.8.12`.
  - `<execution><id>check</id><phase>verify</phase>` enforcing `<element>BUNDLE</element>` with `LINE` `COVEREDRATIO >= 0.80` and `INSTRUCTION` `COVEREDRATIO >= 0.80`, excluding `**/EasyEatApplication.class`, `**/dto/**`, `**/config/**`, and deliberately leaving `BRANCH` ungated.
- **CRITICAL EDITORIAL GUARD (`FR-013`, `FR-016`, `SC-002`)**: Lines 173–185 of `easyeat/backend/pom.xml` contain a historical XML comment citing snapshot numbers (`LINE 89.91%`, `INSTRUCTION 88.58%`, `BRANCH 68.33%`). That XML comment **MUST NOT** be copied into the published excerpt on `easyeat.html`; excerpt strictly the declarative `<rule>` and `<excludes>` XML (paired with the concise `ci.yml` command header) and explain the `BUNDLE`-over-`PACKAGE` engineering rationale in prose without quoting any percentage outside `>= 80%`.

### 2.4 Verifiable Source for Seeded Demo Accounts & Mercado Pago Sandbox Buyer (`FR-014a`)
- **4 Public Seeded Role Accounts** (`G12---GDSI/README.md`, lines 76–81):
  - Shared password: `Password123`
  - `Diner`: `juan.comensal@gmail.com`
  - `Chef / KDS`: `carlos.chef@cafeparque.com` (Café Parque)
  - `Counter`: `maria.encargada@cafeparque.com` (Café Parque)
  - `Admin`: `laura.admin@cafeparque.com` (Café Parque)
- **Owner-Authorized Mercado Pago Sandbox Test Buyer** (`ValentinoCarmonaS/presentacion-barcelo/index.html`, Slide 11, lines 1430–1452):
  - Username: `test_user_1454509343245501984@testuser.com`
  - Password: `jLTzOz0OKE`
  - Explicit framing: Test-only sandbox buyer account with **zero real charges**, paired with an incognito/private browser window recommendation to avoid Mercado Pago real-vs-test session conflicts (`invalid_users_types_error`).

---

## 3. WCAG 2.2 AA Contrast & Token Verification for New `SPEC-03B` Primitives

All new `SPEC-03B` elements (inline SVG diagrams, `.cs-demo-access` credentials panel, `.cs-copy-btn` states, `.cs-copy-status`) reuse tokens already mathematically verified in `specs/003-projects-case-studies/research.md` §3:

| Component / Element | Foreground / Border Token | Surface Token | Verified Contrast | WCAG 2.2 AA Status |
|---|---|---|---|---|
| Inline SVG primary node labels | `--color-text-primary` (`#f0ede8`) | `--color-bg-raised` (`#111115`) / `--color-bg-base` (`#0b0b0d`) | **16.13:1 / 16.84:1** | PASS AAA |
| Inline SVG secondary sub-labels | `--color-text-secondary` (`#8a8a96`) | `--color-bg-raised` (`#111115`) / `--color-bg-base` (`#0b0b0d`) | **5.52:1 / 5.76:1** | PASS AA |
| Inline SVG accent boundaries & arrowheads | `--color-accent` (`#c9a96e`) | `--color-bg-raised` (`#111115`) / `--color-bg-base` (`#0b0b0d`) | **8.42:1 / 8.79:1** | PASS AAA |
| Inline SVG structural connectors & node frames | `--color-text-secondary` (`#8a8a96`) for directional arrows; `--rule-color` (`#4a4a56`) for static container frames | `--color-bg-raised` (`#111115`) | **5.52:1** (arrows) | PASS AA (SC 1.4.11 >= 3:1) |
| `.cs-demo-access` cold-start & sandbox notices | `--color-status-warning` (`#d99b43`) | `--color-status-warning-dim` on `raised` | **6.30:1** | PASS AA+ |
| `.cs-copy-btn` default border & text | `--color-text-secondary` border / `--color-text-primary` text | `--color-bg-base` / `--color-bg-raised` | **5.52:1+** / **16.13:1+** | PASS AA (1.4.11 & 1.4.3) |
| `.cs-copy-btn[data-copy-state="copied"]` | `--color-accent` text & border | `--color-accent-dim` over `raised` | **6.14:1** | PASS AA+ |
| `.cs-copy-btn[data-copy-state="fallback"]` | `--color-text-primary` text / `--color-text-secondary` border | `--color-bg-muted` | **12.19:1** | PASS AAA |

*Guard*: Never render `--color-text-secondary` text over `--color-bg-muted` (`4.17:1`, FAIL) inside SVG nodes, credentials cards, or table headers.

---

## 4. Consolidated Architectural Decisions (Resolved via `/grill-me`, `2026-12-15`)

### Decision 1 — Inline Semantic `<svg>` for Both Mandatory Structured Diagrams (`FR-008`, `FR-012`)
- **Decision**: Author both mandatory technical diagrams as **inline semantic `<svg>`** elements directly inside `<figure class="cs-diagram">` containers in `src/projects/easyeat.html`:
  - **Diagram 1** (Block 3 `Architecture`): *Multi-Tenant & 4-Role Operational Architecture + Mercado Pago Payment/Webhook Boundary* (`viewBox="0 0 920 430"`).
  - **Diagram 2** (Block 6 `AI/SDD Process`): *Scrum + Spec Kit Team-Scale SDD Pipeline* (`constitution.md` `v2.1.1` -> 28 specs `001`–`028` -> 6-person branch handoff -> PR & `CI` `mvn -B clean verify` / Vitest / WCAG gate, `viewBox="0 0 920 290"`).
- **Styling & Accessibility Rules**:
  - Consume colors, typography (`var(--text-xs)`, `var(--text-sm)`, `var(--weight-*)`, `var(--tracking-wide)`), and strokes (`var(--rule-width)`, `calc(var(--rule-width) * 1.5)`) exclusively via CSS classes in `src/css/case-study.css` referencing `var(--...)` from `src/css/tokens.css` (zero hardcoded hex colors or raw typography/stroke literals inside CSS or `<svg>` markup; validated in `/speckit-analyze` + `/grill-me` on `2026-12-16`).
  - Every inline `<svg>` MUST carry `role="img"`, `aria-labelledby="diag-X-title diag-X-desc"`, `<title id="diag-X-title">`, and `<desc id="diag-X-desc">` describing the full architectural/pipeline flow for screen readers, paired with a concise `<figcaption class="cs-diagram__caption">`.
  - Responsive containment: `.cs-diagram__frame` wraps the `<svg>` with `overflow-x: auto; max-width: 100%;` and sets a readable `min-width` floor (e.g., `34rem` / `544px` via CSS) while scaling up cleanly to `width: 100%` on tablet/desktop — preventing microscopic illegible text on `320px`–`375px` phones while guaranteeing **zero** page-level horizontal overflow (`FR-017`, `SC-006`).
- **Rationale**: External `<img src="...svg">` files are sandboxed by browsers and cannot inherit CSS custom properties (`var(--...)`) or host-loaded Google Fonts (`Geist`, `DM Mono`), forcing hardcoded hex duplicates and system fallback fonts. Inline `<svg>` achieves 100% token fidelity (`shadcn/SKILL.md` §1), zero extra HTTP requests, crisp selectable/searchable technical labels, and full static no-JS operability.
- **Alternatives considered**:
  - *Standalone `.svg` files in `src/img/projects/easyeat/` via `<img>`*: Aligns with the optional folder hint in `backlog-producto.md`, but breaks `tokens.css` inheritance and Google Fonts rendering.
  - *Mermaid.js runtime rendering*: Violates Constitution Principle IV (zero runtime JS libraries, zero external dependencies).
  - *Static PNG exports*: Raster blur on HiDPI displays, larger payloads, and unmaintainable color/font drift.

### Decision 2 — Verifiable Backend Excerpt & Honest SDD Authorship Framing (`FR-011`)
- **Decision**: Showcase a concise (~26-line) verified excerpt of **`WebhookSignatureValidator.java` (`isValidSignature`)** from `easyeat/backend/src/main/java/com/easyeat/order/service/WebhookSignatureValidator.java` (`main`) inside Block 5 (`Technical Deep Dive & Decisions`), framed transparently in the panel caption as the **fail-closed Mercado Pago webhook signature guard (`INV-08`, Spec `018`) specified and audited under human-in-the-loop SDD**. Cover `PaymentGatewayPort` (hexagonal DIP abstraction), idempotent payment state guards (`PaymentWebhookService`), and `409 ACTIVE_RESERVATION_EXISTS` handling directly in the structured `Why / Decision / Trade-off / Result` card above it.
- **Rationale**: Combines immediate recognition for recruiters and non-technical stakeholders (preventing spoofed Mercado Pago payment confirmations) with high backend engineering rigor for technical evaluators (fail-closed missing-secret check, 300s replay-window protection, constant-time `MessageDigest.isEqual` HMAC-SHA256 verification), while honoring Valentino's explicit `OWNERSHIP_FIRST` nuance that architectural invariants and review are his and implementation code was produced via Spec Kit SDD.
- **Alternatives considered**:
  - *`PaymentGatewayPort.java` only*: Clean hexagonal DIP interface, but more abstract for recruiters and non-technical reviewers than concrete Mercado Pago webhook security.
  - *`PaymentWebhookService.java` only*: Longer state-transition method; less immediately legible in a compact 25-line panel.
  - *Plain-text spec excerpt from `specs/018-*`*: Demonstrates specification prose, but `FR-011` specifically highlights a verifiable backend decision/contract artifact in `Technical Deep Dive & Decisions` while `F03` already covers the Spec Kit specification flow.

### Decision 3 — Progressive Quick-Copy Architecture & Compact Credentials Scope (`FR-014a`)
- **Decision**:
  - **Scope**: Render `Live Demo Access & Test Credentials` inside Block 1 (`Overview & Context`) strictly when `Live Demo` passes the 90-second reachability gate (`FR-014`), mirroring the compact layout validated in `ValentinoCarmonaS/presentacion-barcelo` (Slide 11):
    1. Shared app password row (`Password123`) with quick-copy button;
    2. 4 seeded role credential cards (`Diner`, `Chef / KDS`, `Counter`, `Admin`) displaying each email in selectable monospace `<code>` plus an individual quick-copy button;
    3. Highlighted **Mercado Pago Sandbox Test Buyer** panel clearly badged `Sandbox Test Data · Zero Real Charges`, displaying username (`test_user_1454509343245501984@testuser.com`) and password (`jLTzOz0OKE`) with quick-copy buttons plus an explicit incognito/private browser window recommendation;
    4. Concise factual **Render Free-Tier Cold-Start Notice** (`Initial wake-up on Render's free tier may take ~30–60 seconds; please allow the service to wake before retrying.`).
    - Omit the raw test credit card table (`5031 7557...` / `APRO`) to keep `Overview & Context` scannable and focused (available in `G12---GDSI/README.md` if needed).
  - **JavaScript modularization**: Create a small, zero-dependency, reusable module **`src/js/case-study-copy.js`** loaded with `defer` on `src/projects/easyeat.html` (and reusable by future deployed case studies in `SPEC-07`). Do **not** modify `src/js/contact.js`.
    - Every `<button type="button" class="cs-copy-btn" data-copy-text="..." data-copy-label="..." hidden>` starts hidden so zero inert buttons exist when JS is disabled; selectable `<code>` values remain 100% usable without JS.
    - On `DOMContentLoaded`, the script unhides all `[data-copy-text]` buttons inside `[data-copy-scope]`, binds click handlers using `navigator.clipboard.writeText`, manages per-button sequence counters and `2500ms` reset timers cleanly, announces `"<Label> copied to clipboard"` through a single shared `<p class="cs-copy-status" aria-live="polite" aria-atomic="true">`, and degrades to selecting the sibling `<code>` value + persistent manual-copy status message on missing Clipboard API or denied permission (zero `document.execCommand`).
  - **CSS modularization**: Append reusable `.cs-demo-access*`, `.cs-cred-*`, `.cs-copy-btn*`, `.cs-copy-status*`, `.cs-ownership-table--specs` (5-column `Spec Range` extension over `SPEC-03`'s 4-column base table), and `.cs-svg*` rules cleanly to **`src/css/case-study.css`** using 100% `var(--...)` tokens from `src/css/tokens.css`.
- **Rationale**: Keeps `src/js/contact.js` untouched (zero Home regression risk), delivers genuine evaluator convenience with full WCAG 2.2 AA and no-JS resilience, and establishes reusable case-study primitives for future Render-deployed projects (`SPEC-07`).
- **Alternatives considered**:
  - *Merging into `src/js/contact.js`*: Unnecessarily couples Home `#contact` to case-study pages and risks regressions in closed `SPEC-02`.
  - *Adding a separate `src/css/easyeat.css`*: Fragments the shared case-study stylesheet established in `SPEC-03` (`shadcn/SKILL.md` §4.5).
  - *Including the full `APRO`/`OTHE`/`CONT` test card table*: Bloats `Overview & Context` beyond its compact synthesis role.

### Decision 4 — Deterministic 90-Second Render `Live Demo` Verification Gate (`FR-014`)
- **Decision**: Execute a deterministic pre-publication probe against `https://easyeat-frontend.onrender.com` allowing up to **90 seconds total** with retry intervals (e.g., `GET` requests every `10s` with `15s` per-attempt timeout) to wake a sleeping Render free-tier dyno:
  - **Outcome A — Active (`HTTP 2xx`/`3xx` confirmed within 90s)**:
    - Include `Live Demo ↗` (`https://easyeat-frontend.onrender.com`, `target="_blank" rel="noopener noreferrer"`, directly activatable with zero modal interception) in BOTH `src/projects/easyeat.html` top `.cs-actions` bar AND EasyEat's featured card #1 in `src/index.html#projects`.
    - Render the conditional `Live Demo Access & Test Credentials` block inside Block 1 (`Overview & Context`) and include `<script src="../js/case-study-copy.js" defer></script>`.
  - **Outcome B — Unavailable (suspended, `404`, network error, or persistent `5xx` past 90s)**:
    - Omit `Live Demo` cleanly from BOTH `src/projects/easyeat.html` top `.cs-actions` bar AND EasyEat's featured card #1 in `src/index.html#projects` (zero disabled stubs, zero dead links).
    - Omit the entire `Live Demo Access & Test Credentials` block AND omit `<script src="../js/case-study-copy.js" defer></script>` from `src/projects/easyeat.html`.
  - Record the exact timestamped probe outcome (`ACTIVE` or `UNAVAILABLE`) in `docs/producto/PORTFOLIO_TRACEABILITY.md` (`FR-018`).
- **Reconciliation with `SPEC-03`**: `SPEC-03` permitted a sleeping Render `503` during Home catalog QA while EasyEat's case study remained unpublished; `SPEC-03B` intentionally upgrades EasyEat's verification to an active 90-second wake-up confirmation so that publishing the live demo link and seeded test credentials guarantees a genuinely working demo session.

### Decision 5 — Published Metadata Transition & Release R2 Scope Boundaries (`FR-001`, `FR-018`)
- **Decision**:
  - When deriving `src/projects/easyeat.html` from `src/projects/_template.html`:
    - **Delete**: `<meta name="robots" content="noindex, nofollow" />`, `.cs-blueprint-banner`, `#template-action-notes`, Ownership Matrix Variant B (`.cs-solo-ownership`), Testing Sub-block 7C (`.cs-debug-steps`), all template variant/optional badges, and all placeholder comments.
    - **Set**: EasyEat-specific `<title>` (`EasyEat Case Study · Valentino Carmona`), factual `<meta name="description">`, `<link rel="canonical" href="https://valentinocarmonas.github.io/projects/easyeat.html" />`, and text-only Open Graph tags (`og:title`, `og:description`, `og:type="article"`, `og:url="https://valentinocarmonas.github.io/projects/easyeat.html"`). Explicitly **omit** `og:image` and `twitter:image` (`MIS-03` and cross-page Open Graph auditing belong to `SPEC-10` / `US-R4-02`).
  - **Untouched boundaries**: Zero edits to `#about` (`SPEC-05`), `#profile` (`SPEC-09`), `#footer` (`6/2` preserved intact), or the 8 remaining project cards in `#projects` (`SPEC-04`, `SPEC-06`, `SPEC-07`).
