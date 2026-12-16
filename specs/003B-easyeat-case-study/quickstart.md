# Quickstart & Validation Guide: `003B-easyeat-case-study`

**Branch**: `003B-easyeat-case-study` | **Date**: 2026-12-15 | **Plan**: [plan.md](plan.md) | **Spec**: [spec.md](spec.md)

This guide defines the executable verification protocol for closing `SPEC-03B` (`US-R2-06`, Flagship Case Study #1 — **EasyEat**) against `FR-001`–`FR-018` (including `FR-014a`), `SC-001`–`SC-007`, and all five Constitutional Quality Gates (`.specify/memory/constitution.md` `v1.2.0`).

---

## 1. Pre-Implementation Blocking Gates

### 1.1 Gate 1 — Verify `SPEC-03` Prerequisite Closure
Run before starting `SPEC-03B` implementation tasks to confirm `SPEC-03` foundational artifacts exist on the working branch:
```bash
test -f src/index.html \
  && grep -q 'id="projects"' src/index.html \
  && test -f src/css/projects.css \
  && test -f src/css/case-study.css \
  && test -f src/projects/_template.html \
  && echo "PASS: SPEC-03 prerequisites present — SPEC-03B implementation unblocked" \
  || echo "BLOCKED: SPEC-03 must be implemented and merged before executing SPEC-03B"
```

### 1.2 Gate 2 — Deterministic 90-Second Render `Live Demo` Reachability Probe (`FR-014`)
Run before finalizing `src/projects/easyeat.html` and updating EasyEat's featured card #1 in `src/index.html#projects`. Allows up to **90 seconds** across wake-up retries for Render free-tier cold start:
```bash
python3 -c '
import sys, time, urllib.request, urllib.error

url = "https://easyeat-frontend.onrender.com"
deadline = time.monotonic() + 90.0
attempt = 0
last_status = "NO_RESPONSE"

while time.monotonic() < deadline:
    attempt += 1
    remaining = max(1.0, deadline - time.monotonic())
    timeout = min(15.0, remaining)
    req = urllib.request.Request(url, method="GET", headers={"User-Agent": "spec03b-live-demo-probe/1.0"})
    try:
        with urllib.request.urlopen(req, timeout=timeout) as resp:
            code = resp.status
            if 200 <= code < 400:
                print(f"OUTCOME A — ACTIVE: {url} returned HTTP {code} on attempt {attempt}")
                sys.exit(0)
            last_status = f"HTTP {code}"
    except urllib.error.HTTPError as e:
        last_status = f"HTTP {e.code}"
        if e.code == 404:
            print(f"OUTCOME B — UNAVAILABLE: {url} returned HTTP 404 (permanent) on attempt {attempt}")
            sys.exit(2)
    except Exception as ex:
        last_status = f"ERROR: {ex}"

    if time.monotonic() + 10.0 < deadline:
        time.sleep(10.0)
    else:
        break

print(f"OUTCOME B — UNAVAILABLE: {url} did not return HTTP 2xx/3xx within 90s (last: {last_status})")
sys.exit(2)
'
```
- **Exit code `0` (`OUTCOME A — ACTIVE`)**: Publish `Live Demo ↗` in BOTH `src/projects/easyeat.html` and `src/index.html#projects` (card #1), render `Live Demo Access & Test Credentials` inside `#overview`, and ship `src/js/case-study-copy.js`.
- **Exit code `2` (`OUTCOME B — UNAVAILABLE`)**: Cleanly omit `Live Demo` from BOTH `src/projects/easyeat.html` and `src/index.html#projects` (card #1), omit `Live Demo Access & Test Credentials`, and omit `src/js/case-study-copy.js`.

### 1.3 Local Static Preview Server
```bash
python3 -m http.server 8000 --bind 127.0.0.1 --directory src
```
- Home `Projects`: `http://127.0.0.1:8000/#projects`
- Published EasyEat case study: `http://127.0.0.1:8000/projects/easyeat.html`

---

## 2. Deterministic Static Audits (Run Before Browser QA)

### 2.1 File Presence & Untouched Module Guards
```bash
test -f src/projects/easyeat.html \
  && test -f src/css/case-study.css \
  && test -f src/projects/_template.html \
  && echo "PASS: EasyEat case study and shared template assets present"
```
Verify `src/css/tokens.css`, `src/css/base.css`, `src/css/projects.css`, `src/js/contact.js`, and `src/projects/_template.html` remain unmodified in `git diff`:
```bash
git diff --name-only -- src/css/tokens.css src/css/base.css src/css/projects.css src/js/contact.js src/projects/_template.html
```
*(Expected: empty output.)*

### 2.2 Token Compliance (Constitution Gate #3 / `shadcn/SKILL.md`)
Confirm zero hardcoded hex/rgb/hsl colors, raw pixel font-sizes/radii/borders, raw numeric font-weights/letter-spacing, raw font families, or prohibited shadows/blur in `src/css/case-study.css` AND zero inline hardcoded hex colors inside `src/projects/easyeat.html` SVG markup:
```bash
grep -En '#[0-9a-fA-F]{3,8}|rgba?\(|hsla?\(|border-radius:\s*[0-9]+px|border(-[a-z]+)?:\s*[0-9]+px|font-size:\s*[0-9]+px|font-weight:\s*[0-9]{3}|letter-spacing:\s*[0-9.]+(em|px)|stroke-width:\s*[0-9]|font-family:\s*[^v]|box-shadow:|backdrop-filter:' src/css/case-study.css \
  && echo "FAIL: hardcoded visual literal or prohibited effect in src/css/case-study.css" \
  || echo "PASS: src/css/case-study.css is 100% token-driven"

python3 -c '
import re, sys
html = open("src/projects/easyeat.html", encoding="utf-8").read()
svgs = re.findall(r"<svg\b.*?</svg>", html, flags=re.S)
assert len(svgs) == 2, f"FAIL: expected exactly 2 inline SVGs, found {len(svgs)}"
for idx, svg in enumerate(svgs, 1):
    assert re.search(r"role=\"img\"", svg), f"FAIL: SVG #{idx} missing role=\"img\""
    assert re.search(r"<title\b", svg) and re.search(r"<desc\b", svg), f"FAIL: SVG #{idx} missing <title>/<desc>"
    hex_hits = re.findall(r"#[0-9a-fA-F]{3,8}", svg)
    assert not hex_hits, f"FAIL: SVG #{idx} contains hardcoded hex colors: {hex_hits}"
print("PASS: 2 accessible, token-driven inline SVGs verified")
'
```

### 2.3 Editorial Integrity, `F04` Authorship, Percentage & Scope Audit (Constitution Gate #1)
Verify zero hype adjectives, zero `CI/CD`, zero branch `029`, zero percentages outside `80%`, zero blueprint leftovers (`noindex`, `.cs-blueprint-banner`), zero `Video Walkthrough`, zero decorative `<img>` screenshots inside `#main-content`, and complete `001`–`028` coverage:
```bash
python3 -c '
import re, sys

html = open("src/projects/easyeat.html", encoding="utf-8").read()
visible = re.sub(r"<!--.*?-->", "", html, flags=re.S)

# 1. Anti-hype, CI/CD, Video Walkthrough, branch 029, blueprint leftovers
forbidden = [
    (r"\b(world-class|production-grade|highly scalable|enterprise-grade|complete|perfect|zero technical debt|optimal complexity|exhaustive)\b", "hype adjective"),
    (r"CI/CD", "CI/CD mislabeling"),
    (r"Video Walkthrough", "absent Video Walkthrough stub"),
    (r"\b029\b|backend-resource-efficiency", "unmerged branch 029 reference"),
    (r"noindex", "residual noindex directive"),
    (r"cs-blueprint-banner|Internal Structural Blueprint|template-action-notes|cs-solo-ownership|cs-debug-steps", "residual blueprint element"),
    (r"og:image|twitter:image", "premature social preview image deferred to SPEC-10"),
]
for pat, label in forbidden:
    m = re.search(pat, visible, re.I)
    assert not m, f"FAIL: found {label}: {m.group(0)!r}"

# 2. Zero percentages outside >= 80% (strip CSS/HTML attribute percentages like 100% if any)
text_only = re.sub(r"<[^>]+>", " ", visible)
pcts = re.findall(r"\b\d+(?:\.\d+)?%", text_only)
bad_pcts = [p for p in pcts if p != "80%"]
assert not bad_pcts, f"FAIL: unrequested percentages found in prose/excerpts: {bad_pcts}"

# 3. Zero decorative <img> screenshots inside <main>
main_m = re.search(r"<main\b.*?</main>", visible, flags=re.S)
assert main_m, "FAIL: <main> landmark missing"
assert not re.search(r"<img\b", main_m.group(0), re.I), "FAIL: unexpected <img> inside <main> (decorative screenshot prohibited)"

# 4. Published metadata check
assert re.search(r"<title>EasyEat Case Study", html), "FAIL: missing EasyEat <title>"
assert re.search(r"<link rel=\"canonical\" href=\"https://valentinocarmonas\.github\.io/projects/easyeat\.html\"", html), "FAIL: missing canonical link"
assert re.search(r"property=\"og:title\"", html) and re.search(r"property=\"og:description\"", html), "FAIL: missing text-only Open Graph tags"

# 5. Exactly 8 canonical sections + 8 TOC entries + 2 <pre> code excerpts
sections = re.findall(r"<section class=\"cs-section\" id=\"([^\"]+)\"", visible)
expected_sections = ["overview", "problem", "architecture", "ownership", "deep-dive", "ai-sdd", "testing-debugging", "lessons"]
assert sections == expected_sections, f"FAIL: section order mismatch: {sections}"
pres = re.findall(r"<pre\b", visible)
assert len(pres) == 2, f"FAIL: expected exactly 2 verifiable code/CI excerpts, found {len(pres)}"

# 6. Ownership Matrix (#ownership): 5-column specs variant, exactly 9 tbody rows, exact disjoint 18 + 10 = 28 partition across Rows 3–9
own_m = re.search(r"<section[^>]*id=\"ownership\"[^>]*>.*?</section>", visible, flags=re.S)
assert own_m, "FAIL: #ownership section missing"
own_html = own_m.group(0)
assert "cs-ownership-table--specs" in own_html, "FAIL: #ownership table missing cs-ownership-table--specs modifier"
tbody_m = re.search(r"<tbody\b.*?</tbody>", own_html, flags=re.S)
assert tbody_m, "FAIL: #ownership <tbody> missing"
row_blocks = re.findall(r"<tr\b.*?</tr>", tbody_m.group(0), flags=re.S)
assert len(row_blocks) == 9, f"FAIL: expected exactly 9 Ownership Matrix rows, found {len(row_blocks)}"
assert "Excluded" in row_blocks[8], "FAIL: Row 9 missing explicit Excluded demarcation in #ownership"

def parse_spec_ids(cell_html):
    txt = re.sub(r"<[^>]+>", " ", cell_html)
    ids = {int(n) for n in re.findall(r"\b(0[0-2]\d)\b", txt)}
    for start_s, end_s in re.findall(r"\b(0[0-2]\d)\s*[–-]\s*(0[0-2]\d)\b", txt):
        ids.update(range(int(start_s), int(end_s) + 1))
    return ids

row_spec_sets = []
for idx, tr in enumerate(row_blocks, 1):
    cells = re.findall(r"<(?:td|th)\b[^>]*>(.*?)</(?:td|th)>", tr, flags=re.S)
    assert len(cells) == 5, f"FAIL: #ownership row {idx} expected 5 columns, found {len(cells)}"
    row_spec_sets.append(parse_spec_ids(cells[1]))

personal_sets = row_spec_sets[2:8]  # Rows 3–8 (Collaborated on / Implemented)
personal_specs = set().union(*personal_sets)
excluded_specs = row_spec_sets[8]   # Row 9 (Excluded · Team-owned)
assert sum(len(s) for s in personal_sets) == len(personal_specs) == 18, (
    f"FAIL: expected 18 disjoint personal/collaborative specs in Rows 3–8, got {sorted(personal_specs)}"
)
assert len(excluded_specs) == 10, f"FAIL: expected 10 excluded specs in Row 9, got {sorted(excluded_specs)}"
assert personal_specs.isdisjoint(excluded_specs), f"FAIL: overlap between personal and excluded specs: {sorted(personal_specs & excluded_specs)}"
assert (personal_specs | excluded_specs) == set(range(1, 29)), (
    f"FAIL: incomplete 001–028 partition across Rows 3–9; missing={sorted(set(range(1, 29)) - (personal_specs | excluded_specs))}"
)

print("PASS: EasyEat editorial, metadata, F03/F04/F05/F06 structural checks all passed")
'
```

### 2.4 Home `Projects` Publication Count (`1/9` Published, `8/9` Unpublished), Dual-Layer `Live Demo` Consistency & Zero Nested Interactive Elements (`FR-002`, `FR-003`, `FR-014`)
```bash
python3 -c '
import os, re
from html.parser import HTMLParser

index_html = open("src/index.html", encoding="utf-8").read()
case_html = open("src/projects/easyeat.html", encoding="utf-8").read()

# 1. Exact 1/9 published and 8/9 unpublished cards in #projects
proj_m = re.search(r"<section[^>]*id=\"projects\"[^>]*>.*?</section>", index_html, re.S)
assert proj_m, "FAIL: #projects missing in src/index.html"
proj = proj_m.group(0)
pub = re.findall(r"project-card--published", proj)
unpub = re.findall(r"project-card--unpublished", proj)
assert len(pub) == 1 and len(unpub) == 8, f"FAIL: expected 1 published / 8 unpublished, found {len(pub)} / {len(unpub)}"
assert "href=\"projects/easyeat.html\"" in proj, "FAIL: EasyEat card missing link to projects/easyeat.html"

# 2. Dual-layer Live Demo + credentials synchronization check
demo_url = "https://easyeat-frontend.onrender.com"
easy_card_m = re.search(r"<article[^>]*project-card--featured[^>]*>.*?</article>", proj, re.S)
assert easy_card_m, "FAIL: EasyEat featured card not found"
home_has_demo = demo_url in easy_card_m.group(0)
case_has_demo = demo_url in case_html
case_has_creds = "cs-demo-access" in case_html
case_has_js = "case-study-copy.js" in case_html
disk_has_js = os.path.isfile("src/js/case-study-copy.js")
assert home_has_demo == case_has_demo == case_has_creds == case_has_js == disk_has_js, (
    f"FAIL: Live Demo mismatch — home={home_has_demo}, case={case_has_demo}, creds={case_has_creds}, js={case_has_js}, disk_js={disk_has_js}"
)

# 3. Zero nested interactive elements across both pages
class NestCheck(HTMLParser):
    def __init__(self):
        super().__init__()
        self.stack, self.errors = [], []
    def handle_starttag(self, tag, attrs):
        if tag in ("a", "button") and any(t in ("a", "button") for t in self.stack):
            self.errors.append(f"Nested <{tag}> inside {self.stack}")
        self.stack.append(tag)
    def handle_endtag(self, tag):
        if tag in self.stack:
            while self.stack and self.stack[-1] != tag:
                self.stack.pop()
            if self.stack:
                self.stack.pop()

for path, content in (("src/index.html", index_html), ("src/projects/easyeat.html", case_html)):
    p = NestCheck()
    p.feed(content)
    assert not p.errors, f"FAIL: {path}: {p.errors}"

print(f"PASS: 1/9 published, 8/9 unpublished, dual-layer Live Demo sync={home_has_demo}, 0 nested interactive controls")
'
```

---

## 3. End-to-End Browser Verification Scenarios (`SC-001`–`SC-007`)

### Scenario A — Home `#projects` Integration & Anti-404 Protection (`SC-003`, `FR-002`, `FR-003`)
1. Open `http://127.0.0.1:8000/#projects` at `1280×800` and `375×812`.
2. Confirm featured card #1 (`EasyEat`) displays `Read case study →` and transitions cleanly on hover/focus without adding extra summary items beyond the 6 compact card elements.
3. Click the empty surface of EasyEat's card AND test activating `Read case study →` via keyboard: confirm navigation to `/projects/easyeat.html`.
4. Return to `/#projects` and activate EasyEat's `GitHub ↗` and (if active under Outcome A) `Live Demo ↗` via both mouse and keyboard (`Tab` + `Enter`): confirm ONLY the external URL opens in a new tab with **zero** simultaneous navigation to `/projects/easyeat.html`.
5. Confirm all 8 remaining cards (`RoomRTC`, `Engineering Portfolio`, `PSA & PMTool`, `Balatro Clone`, `Balatro Web`, `API-CRUD`, `Real-Time Chat`, `Sokoban`) still display non-navigable `Case study coming soon` with zero 404s.

### Scenario B — `Ownership Matrix` (`F04`) & Editorial Truthfulness (`SC-001`, `FR-009`, `FR-010`)
1. Open `http://127.0.0.1:8000/projects/easyeat.html` and jump to `#ownership` via the in-page index.
2. Confirm the 9-row table cleanly separates:
   - Leadership (`Led`) and all-28-spec authorship (`Authored`);
   - Collaborative auth (`001`/`002`) and Valentino's implemented subsystems (`003`, `005`, `006`, `008`, `011`, `013`, `014`, `017`, `018`, `019`, `023`, `024`–`027`, `028`);
   - The 10 explicitly excluded teammate-implemented specs (`004`, `007`, `009`, `010`, `012`, `015`, `016`, `020`, `021`, `022`) badged `Excluded · Team-owned`.
3. Confirm zero teammates' personal names or handles appear anywhere on the page and unmerged branch `029` is never mentioned.

### Scenario C — Technical Diagrams, Verifiable Excerpts, `F03` & `F05` (`SC-002`, `FR-008`, `FR-011`–`FR-013`)
1. Inspect Block 3 (`#architecture`): confirm **Diagram 1** renders crisply in dark tokens (`Geist` + `DM Mono`) with clear multi-tenant/4-role + Mercado Pago boundary topology and informative `<figcaption>`.
2. Inspect Block 5 (`#deep-dive`): confirm all 3 `Why / Decision / Trade-off / Result` cards plus **Excerpt 1** (`WebhookSignatureValidator.java`, framed honestly as the SDD-specified/audited fail-closed `INV-08` guard).
3. Inspect Block 6 (`#ai-sdd`): confirm all 4 team-SDD sub-blocks (`Specification Flow`, `Team Coordination & Spec Handoff`, `Human-in-the-Loop Corrections`, `Verification Evidence`) plus **Diagram 2** (`Scrum + Spec Kit Team-Scale SDD Pipeline`).
4. Inspect Block 7 (`#testing-debugging`): confirm strictly 2 verified sub-blocks (zero debugging stub) + **Excerpt 2** (`.github/workflows/ci.yml` + `pom.xml` JaCoCo `>= 80%` `BUNDLE` gate, zero `CI/CD`, zero other percentages).

### Scenario D — Conditional `Live Demo` & Progressive Quick-Copy Credentials (`SC-004`, `FR-014`, `FR-014a`)
- **If Gate 2 = Outcome A (Active)**:
  1. Confirm `Live Demo ↗` in `.cs-actions` opens `https://easyeat-frontend.onrender.com` directly without any modal interception.
  2. Inside `#overview`, locate `Live Demo Access & Test Credentials`: verify the ~30–60s Render cold-start notice, shared `Password123`, all 4 seeded role emails (`Diner`, `Chef / KDS`, `Counter`, `Admin`), and the Mercado Pago sandbox buyer account (`test_user_1454509343245501984@testuser.com` / `jLTzOz0OKE`) with `Sandbox Test Data · Zero Real Charges` badge and incognito warning.
  3. Click and keyboard-activate (`Enter`/`Space`) quick-copy buttons: confirm clipboard value matches, button transitions to `Copied` and auto-resets after `~2.5s`, and `[data-copy-status]` updates via `aria-live="polite"`.
  4. Simulate denied/missing Clipboard API (e.g., override `navigator.clipboard` in DevTools console): confirm sibling `<code>` value is selected visibly, button switches to `Copy manually`, and accessible fallback guidance appears with zero console errors.
  5. Disable JavaScript and reload: confirm `.cs-copy-btn` buttons are hidden cleanly and all credentials remain readable and selectable as plain monospace text.
- **If Gate 2 = Outcome B (Unavailable)**:
  1. Confirm zero `Live Demo` button appears on either `easyeat.html` or Home `#projects` card #1, zero `Live Demo Access & Test Credentials` block renders, and zero `case-study-copy.js` script loads.

### Scenario E — Navigation, `F06`, Responsive Zero-Overflow, WCAG 2.2 AA & Reduced Motion (`SC-005`, `SC-006`, `FR-015`, `FR-017`)
1. Test `/projects/easyeat.html` and `/#projects` at viewports `320px`, `360px`, `375px`, `768px`, `900px`, `1024px`, `1280px`, `1440px`, and `1920px`.
2. Verify in console on every viewport (`true` and `0` console errors):
   ```js
   document.documentElement.scrollWidth <= document.documentElement.clientWidth
   ```
   Confirm `.table-scroll`, `.cs-diagram__frame`, and `.cs-code-panel__pre` scroll locally on `320px`–`375px` phones without breaking page width.
3. Walk every interactive element with `Tab` / `Shift+Tab` / `Enter` / `Space` confirming visible `2px solid var(--color-accent)` focus rings, working top & bottom return links (`../index.html#projects`), working closing footer jump (`../index.html#contact`), and `>= 44×44px` touch targets on `<= 680px` mobile.
4. Emulate `prefers-reduced-motion: reduce`: confirm all transitions settle immediately.
5. Verify Block 8 (`#lessons`) presents all 4 candid system limitations and 2 team-SDD lessons with zero hype.

### Scenario F — Governance & Traceability Continuity (`SC-007`, `FR-018`)
1. Confirm `#footer` on `/` remains at `6` navigable `Currently Available` links + `2` non-interactive `In Development` indicators.
2. Confirm `git diff src/index.html` contains zero edits inside `#about`, `#profile`, `#footer`, or cards #2–#9.
3. Audit `docs/producto/PORTFOLIO_TRACEABILITY.md` (neutral professional Spanish) and `README.md` to confirm `SPEC-03B` decisions, timestamped 90s `Live Demo` probe outcome, and `1/9` published / `8/9` unpublished counts match the live site 100%.
