# Quickstart & Validation Guide: `003-projects-case-studies`

**Branch**: `003-projects-case-studies` | **Date**: 2026-12-13 | **Plan**: [plan.md](plan.md) | **Spec**: [spec.md](spec.md)

This guide defines the executable verification protocol for closing `SPEC-03` (`US-R2-01`, `US-R2-02`) against `FR-001`–`FR-020`, `SC-001`–`SC-007`, and all five Constitutional Quality Gates (`.specify/memory/constitution.md` `v1.1.0`).

---

## 1. Prerequisites & Pre-Implementation Gate (`FR-007`)

1. **Mandatory External URL Gate (`FR-007`)**: Before implementing or closing `src/index.html#projects`, confirm that all 7 `PENDING_OWNER_INPUT` rows in the **External URL Verification Registry** inside [plan.md](plan.md) have been populated and confirmed by Valentino (using GitHub MCP under `ValentinoCarmonaS` or direct confirmation), with zero `[FILL_...]` placeholders remaining.
2. **Local Static Preview Server** (zero build step, zero dependencies):
   ```bash
   python3 -m http.server 8000 --bind 127.0.0.1 --directory src
   ```
   - Home page: `http://127.0.0.1:8000/`
   - Reference case-study blueprint (direct URL only — never linked from Home): `http://127.0.0.1:8000/projects/_template.html`

---

## 2. Deterministic Static Audits (Run Before Browser QA)

Run from the repository root once implementation is complete:

### 2.1 File & Structure Presence
```bash
test -f src/index.html \
  && test -f src/css/base.css \
  && test -f src/css/projects.css \
  && test -f src/css/case-study.css \
  && test -f src/projects/_template.html \
  && test ! -f src/js/projects.js \
  && echo "PASS: expected static files present and zero src/js/projects.js"
```

### 2.2 Token Compliance (Constitution Gate #3 / `shadcn/SKILL.md`)
Confirm zero hardcoded color literals, raw pixel `border-radius`/`border` widths, raw `font-family` declarations, or forbidden shadow/blur effects in new stylesheets (`src/css/projects.css`, `src/css/case-study.css`):
```bash
grep -En '#[0-9a-fA-F]{3,8}|rgba?\(|hsla?\(|border-radius:\s*[0-9]+px|border(-[a-z]+)?:\s*[0-9]+px|font-family:\s*[^v]|box-shadow:|backdrop-filter:' src/css/projects.css src/css/case-study.css \
  && echo "FAIL: hardcoded visual literal or prohibited effect found" \
  || echo "PASS: 100% token-driven stylesheets"
```

### 2.3 Anti-Hype, Authorship, `CI`-Only, & Placeholder URL Scan (Constitution Gate #1)
```bash
# 1. Forbidden hype adjectives & CI/CD inflation across #projects and _template.html
grep -Ein '\b(world-class|production-grade|highly scalable|enterprise-grade|complete|perfect|zero technical debt|optimal complexity|exhaustive)\b|CI/CD|Led the requirements' \
  src/index.html src/projects/_template.html \
  && echo "FAIL: forbidden editorial phrasing found" \
  || echo "PASS: anti-hype and CI-only checks passed"

# 2. Forbidden RoomRTC non-individual subsystems must never appear in src/index.html
grep -Ein 'WSS/TLS|DTLS/SRTP|AES-128|AES-256|HMAC-SHA1|replay[- ]attack' src/index.html \
  && echo "FAIL: excluded RoomRTC subsystem attributed on Home" \
  || echo "PASS: RoomRTC F04 ownership boundary preserved"

# 3. Zero unverified URL placeholders or dead # links in src/index.html#projects
grep -En 'FILL_VERIFIED|PENDING_OWNER_INPUT|href="#"|projects/_template\.html' src/index.html \
  && echo "FAIL: placeholder URL, dead hash, or link to _template.html found in src/index.html" \
  || echo "PASS: zero placeholder URLs and _template.html unlinked from Home"

# 4. Blueprint noindex isolation check
grep -q 'name="robots" content="noindex, nofollow"' src/projects/_template.html \
  && echo "PASS: _template.html excluded from search indexing" \
  || echo "FAIL: missing noindex, nofollow meta tag in _template.html"
```

### 2.4 Zero Nested Interactive Elements Check (`FR-005`)
```bash
python3 -c '
from html.parser import HTMLParser
class NestCheck(HTMLParser):
    def __init__(self):
        super().__init__()
        self.stack = []
        self.errors = []
    def handle_starttag(self, tag, attrs):
        if tag in ("a", "button"):
            if any(t in ("a", "button") for t in self.stack):
                self.errors.append(f"Nested <{tag}> inside {self.stack}")
        self.stack.append(tag)
    def handle_endtag(self, tag):
        if tag in self.stack:
            while self.stack and self.stack[-1] != tag:
                self.stack.pop()
            if self.stack:
                self.stack.pop()
for path in ("src/index.html", "src/projects/_template.html"):
    p = NestCheck()
    p.feed(open(path, encoding="utf-8").read())
    assert not p.errors, f"{path}: {p.errors}"
print("PASS: zero nested interactive elements in src/index.html and src/projects/_template.html")
'
```

---

## 3. End-to-End Browser Verification Scenarios (`SC-001`–`SC-007`)

### Scenario A — Home `#projects` Section Order, Catalog & Two-Tier Scan (`SC-001`, `FR-001`–`FR-004`)
1. Open `http://127.0.0.1:8000/` at `1280×800` and `375×812`.
2. Confirm section order inside `<main id="main-content">`: `#hero` -> `#about` -> `#profile` -> `#projects` -> `#education` -> `#contact`.
3. Verify zero filter/search/sort controls exist in `#projects`.
4. Verify exact two-tier order and canonical names:
   - `Flagship Case Studies` (4): `RoomRTC` (`Team · 4`), `Engineering Portfolio` (`Individual`), `PSA & PMTool` (`Team`), `Balatro Clone` (`Team · 5`).
   - `Personal Backend Projects` (4): `Balatro Web` (`Individual`), `API-CRUD` (`Individual`), `Real-Time Chat` (`Individual`), `Sokoban` (`Individual`).
5. Verify every card contains strictly the 6 compact summary components (title, tier + collaboration badges, 1–2 sentence factual summary, 3–5 stack tags, external links, and status/CTA).
6. Verify tier and collaboration differentiation remains unmistakable in grayscale / without relying on color alone (headings, surface contrast, gold accent rule, solid vs. dashed badges).

### Scenario B — External Links & Unpublished Anti-404 Protection (`SC-002`, `SC-003`, `FR-005`–`FR-007`)
1. Verify all 8 cards expose an active `GitHub` link (`target="_blank" rel="noopener noreferrer"`, descriptive `aria-label`) resolving without `404`.
2. Verify `Live Demo` appears **only** on projects confirmed as deployed in the `FR-007` registry (zero disabled stubs or broken placeholders on non-deployed projects) and resolves without `404`.
3. Verify all 8 cards at the close of `SPEC-03` render `.project-card--unpublished` with `Case study coming soon`, no clickable card hover state, and zero `<a>` links to unpublished `projects/<slug>.html` pages.
4. **Published Stretched-Link Pattern QA (DevTools temporary check — do NOT commit)**:
   - In browser DevTools, temporarily toggle one card from `project-card--unpublished` to `project-card--published` and swap `.project-card__status` for `<a class="project-card__cta" href="projects/_template.html">Read case study →</a>`.
   - Confirm: (a) clicking empty card surface or `Read case study →` navigates cleanly to the target URL; (b) clicking or keyboard-activating `GitHub` or `Live Demo` opens **only** that external URL without triggering simultaneous case-study navigation; (c) Tab order visits external links and the CTA cleanly with visible `--color-accent` focus rings. Reload to discard temporary DevTools edit.

### Scenario C — Standalone Reference Case-Study Blueprint (`SC-004`, `SC-005`, `FR-008`–`FR-016`)
1. Navigate directly to `http://127.0.0.1:8000/projects/_template.html` at `1280×800`, `1024×768`, `768×1024`, and `375×812`.
2. Verify the prominent top **Internal Structural Blueprint** banner (`--color-status-warning`) is visible and zero fabricated project claims or metrics appear anywhere on the page.
3. Verify top return link (`← Back to Projects`) navigates directly to `http://127.0.0.1:8000/index.html#projects`.
4. Verify the redundant top action bar displays slots for `GitHub`, conditional `Live Demo`, and conditional `Video Walkthrough` with zero `404` errors when activated.
5. Verify the in-page section index renders as a sticky left sidebar at `>= 1024px` and collapses cleanly into an interactive native `<details class="cs-toc-disclosure" open>` panel above Block 1 at `< 1024px` (confirm `<summary>` remains interactive on desktop too so closing it on mobile and widening to `>= 1024px` never traps it closed), and every jump link lands on its matching `<section id="...">`.
6. Verify all 8 canonical semantic blocks appear in exact order (`Overview & Context`, `Problem`, `Architecture`, `Ownership Matrix`, `Technical Deep Dive & Decisions`, `AI/SDD Process`, `Testing & Debugging`, `Lessons Learned & Limitations`), including:
   - Both **Team Project** (`Implemented`, `Contributed to`, `Proposed`, `Diagnosed`, `Collaborated on`, plus `Excluded · Team-owned`) and **100% Individual** variants in Block 4 (`Ownership Matrix`).
   - Explicit `Why / Decision / Trade-off / Result` structure and `<pre><code>` slot in Block 5.
   - Explicit optional removal guidance for Block 6 (`AI/SDD Process`) and evidence-adaptive sub-block guidance for Block 7 (`Testing & Debugging`).
7. Verify the compact closing footer exposes direct links to `../index.html#projects` and `../index.html#contact` plus concise identity/professional links, and omits Home's `Portfolio Status` map.

### Scenario D — Responsive Zero-Overflow, WCAG 2.2 AA, Reduced Motion & No-JS (`SC-007`, `FR-015`, `FR-020`)
1. Test both `/` and `/projects/_template.html` at viewports `320px`, `360px`, `375px`, `768px`, `900px`, `1024px`, `1280px`, `1440px`, and `1920px`.
2. Run in browser console on every viewport (expected: `true` and `0` console errors):
   ```js
   document.documentElement.scrollWidth <= document.documentElement.clientWidth
   ```
   Confirm wide `<pre><code>` lines, `.table-scroll` `Ownership Matrix` tables, and `<figure>` diagrams scroll or scale locally without causing page-level overflow.
3. Verify keyboard-only navigation (`Tab` / `Shift+Tab` / `Enter` / `Space`) across every interactive control with visible `2px solid var(--color-accent)` `:focus-visible` outlines.
4. Verify mobile touch targets (`<= 680px` / coarse pointer) measure `>= 44×44px` on `.project-card__ext-link`, `.cs-back-link`, `.cs-action`, `.cs-toc-disclosure__summary`, `.cs-toc__link`, `.cs-footer__nav-link`, and `.cs-footer__link`.
5. Emulate `prefers-reduced-motion: reduce` and confirm all transitions/reveals settle immediately with zero animation.
6. Disable JavaScript in DevTools and reload both `/` and `/projects/_template.html`: confirm all 8 `#projects` cards, external links, `#footer` links, `_template.html` return controls, `<details>` TOC, and closing footer links work 100% natively with all content visible.

### Scenario E — Footer, `#about`, and Traceability Continuity (`SC-006`, `FR-017`, `FR-018`)
1. Inspect `#footer` on `/`: confirm **6 navigable links** under `Currently Available` (`Hero`, `About / Engineering Identity`, `Engineering Profile`, `Projects`, `Education`, `Contact`) and **2 non-interactive items** under `In Development` (`Engineering Practices`, `Algorithms & Data Structures`). Click `Projects` in `#footer` and confirm jump to `#projects`.
2. Confirm `src/index.html#about` has **zero** modifications (`git diff` shows no changes inside `#about`).
3. Inspect `docs/producto/PORTFOLIO_TRACEABILITY.md` (neutral professional Spanish) and `README.md`: confirm `Projects`, `src/projects/_template.html`, live navigable `Footer` behavior (`6/2`), and `src/` file tree are 100% synchronized with zero contradictions.
