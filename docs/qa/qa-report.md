# QA Report — TechWizi Static Business Portfolio

| Field       | Value         |
| ----------- | ------------- |
| Document ID | QA-REPORT-001 |
| Version     | 1.0           |

---

## TASK-001 — Scaffold, Tailwind & design tokens

| Field         | Value                                                                           |
| ------------- | ------------------------------------------------------------------------------- |
| Task          | TASK-001 (M1)                                                                   |
| Branch        | `feature/TASK-001-scaffold`                                                     |
| Commit tested | `02830f7` (working tree has cosmetic-only reformatting; functionally identical) |
| Environment   | Windows · static site · Node v22.18.0 · no browser automation                   |
| Date          | 2026-12-06                                                                      |
| Round         | 1                                                                               |

### Acceptance Criteria Results

| AC   | Requirement                           | Result       | Evidence                                                                                                    |
| ---- | ------------------------------------- | ------------ | ----------------------------------------------------------------------------------------------------------- |
| AC-1 | Orange tokens + Poppins/Inter apply   | **Verified** | Tokens wired (TC-001/002/003 Pass) + visual application confirmed by user (TC-011, _Executed by user_)      |
| AC-2 | Tailwind generates CSS without errors | **Verified** | Config valid (`node --check` Pass, TC-010) + runtime/console confirmed by user (TC-012, _Executed by user_) |
| AC-3 | Only approved dependencies present    | **Verified** | TC-007 Pass — only Tailwind CDN + Google Fonts                                                              |

### Commands Run

| Command                           | Result        |
| --------------------------------- | ------------- |
| `node --check assets/js/main.js`  | Pass          |
| `node --check tailwind.config.js` | Pass          |
| `git diff --stat develop...HEAD`  | 6 files, +269 |

### Security Review Findings

- No secrets/API keys (TC-008 Pass). External origins limited to reputable CDNs/fonts (TC-009 Pass). No `target="_blank"` links yet → no `rel` risk. No `innerHTML`/user input. No localStorage. **No security issues.**

### Code Review Findings

- Semantic HTML, single `h1`, `aria-label` on nav, skip link, logo `alt` + `width/height` (CLS), reduced-motion, focus-visible — all good.
- Button/link color choices are contrast-safe (dark ink on orange; `primary-darker` for text hover).
- Observations: OBS-001 favicon (TASK-017), OBS-002 OG url placeholder (TASK-017), OBS-003 Play CDN (TASK-019), OBS-004 uncommitted reformat (process).

### Bugs Logged

None.

### Decision

**PASS WITH OBSERVATIONS** — All acceptance criteria verified: AC-1 and AC-2 confirmed via user-executed browser checks (TC-011/TC-012, _Executed by user_ on 2026-12-06 — user reported "everything good"), and AC-3 verified statically. No defects from the change. Open items are out-of-scope observations only: OBS-001/002 (favicon, OG url — TASK-017), OBS-003 (Play CDN — TASK-019), OBS-004 (commit the cosmetic reformat so the branch matches the reviewed files).

**User verification recorded:** TC-011 (tokens/fonts render), TC-012 (no console errors), TC-013 (no horizontal scroll 320–1920) — all **Pass, Executed by user**.

---

## TASK-002 — Shared header & footer + active nav

| Field         | Value                                                                       |
| ------------- | --------------------------------------------------------------------------- |
| Task          | TASK-002 (M1)                                                               |
| Branch        | `feature/TASK-002-header-footer`                                            |
| Commit tested | `259c59e` (working tree cosmetic reformatting only; functionally identical) |
| Environment   | Windows · static site · no browser automation                               |
| Date          | 2026-12-06                                                                  |
| Round         | 1                                                                           |

### Acceptance Criteria Results

| AC   | Requirement                                 | Result                      | Evidence                                                                                                                                                                  |
| ---- | ------------------------------------------- | --------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| AC-1 | Header/footer identical across pages        | **Verified (current page)** | Markup + canonical partials (TC-020/022/023 Pass); render/responsive confirmed by user (TC-027, _Executed by user_); cross-page identity deferred to later pages (TC-029) |
| AC-2 | Active nav highlight                        | **Verified**                | `aria-current="page"` + CSS (TC-021 Pass) + visual highlight confirmed by user (TC-028, _Executed by user_)                                                               |
| AC-3 | Footer has nav, contact, socials, copyright | **Verified**                | TC-023 Pass                                                                                                                                                               |

### Commands Run

| Command                                          | Result            |
| ------------------------------------------------ | ----------------- |
| `get_errors` (index.html, main.css, partials/\*) | No errors         |
| `git diff --stat develop...HEAD`                 | 4 files, +446/−18 |

### Security Review Findings

- Social links use `target="_blank" rel="noopener noreferrer"` (TC-024 Pass). No secrets (TC-025 Pass). No unsafe HTML/user input/storage. **No security issues.**

### Code Review Findings

- Header: logo alt+dimensions, nav `aria-label`, 6 items, active state, CTA, hamburger (`aria-expanded`/`aria-controls`). Footer: `<address>`, `tel:`/`mailto:`, social `aria-label`s, 44px social targets, copyright. Good.
- Observations: OBS-005 duplicated-fragment divergence risk; OBS-006 single page (cross-page identity unverifiable); OBS-007 hamburger non-functional (TASK-003); OBS-008 placeholder contact/socials (TASK-016/022); OBS-009 uncommitted reformat.

### Bugs Logged

None.

### Decision

**PASS WITH OBSERVATIONS** — AC-1/AC-2/AC-3 verified: static checks pass and the user confirmed the browser rendering (TC-027/TC-028, _Executed by user_ on 2026-12-06 — reported "all good"). No defects. Open items are out-of-scope observations: OBS-005 (duplicated-fragment divergence risk), OBS-006/TC-029 (cross-page identity verifiable once more pages exist), OBS-007 (hamburger — TASK-003), OBS-008 (placeholder contacts/socials — TASK-016/022), OBS-009 (commit reformat before merge).

**User verification recorded:** TC-027 (header/footer render + responsive), TC-028 (active nav highlight) — **Pass, Executed by user**.

---

## TASK-003 — Responsive navigation

| Field         | Value                                                         |
| ------------- | ------------------------------------------------------------- |
| Task          | TASK-003 (M1)                                                 |
| Branch        | `feature/TASK-003-navigation`                                 |
| Commit tested | `0a1fb97`                                                     |
| Environment   | Windows · static site · Node v22.18.0 · no browser automation |
| Date          | 2026-12-06                                                    |
| Round         | 1                                                             |

### Acceptance Criteria Results

| AC   | Requirement                             | Result       | Evidence                                                                        |
| ---- | --------------------------------------- | ------------ | ------------------------------------------------------------------------------- |
| AC-1 | Drawer opens, focus trapped, ESC closes | **Verified** | Markup + JS (TC-041/043 Pass) + user browser check (TC-046, _Executed by user_) |
| AC-2 | Bottom nav 5 links, hidden ≥lg          | **Verified** | TC-042 Pass + user browser check (TC-047, _Executed by user_)                   |
| AC-3 | Keyboard dropdowns reachable            | **Verified** | BUG-001 fixed (TC-045 Pass) + user keyboard check (TC-048, _Executed by user_)  |

### Commands Run

| Command                          | Result             |
| -------------------------------- | ------------------ |
| `get_errors` (5 files)           | No errors          |
| `node --check assets/js/main.js` | Pass               |
| `git diff --stat develop...HEAD` | 9 files, +1104/−40 |

### Security Review Findings

- No secrets; external links safe; drawer/dropdown JS uses no `innerHTML` with data. **No security issues.**

### Code Review Findings

- Drawer: solid focus-trap/ESC/backdrop/focus-return. Dropdown keyboard handlers present. Bottom nav correct. Logo assets rewired (dark-on-light header, light-on-dark footer).
- **Defect (fixed @ `33034b2`):** dropdown `<ul>` lacked `hidden` → menus visible on load (BUG-001) — now resolved.
- Brand/logo naming to confirm (TC-050).

### Bugs Logged

- **BUG-001** (High/P1) — Desktop dropdown menus visible on initial page load. **Closed** on retest @ `33034b2`.

### Decision

**PASS WITH OBSERVATIONS** — All ACs verified: AC-1/AC-2/AC-3 confirmed via user browser checks (TC-046/047/048, _Executed by user_ on 2026-12-06 — "working correctly"), and BUG-001 resolved (TC-045 Pass). No open bugs. Open items are observations only: brand/logo naming + variant confirmation (TC-050) and placeholder links to not-yet-built service/project detail pages (TASK-010/TASK-012).

### Re-verification (Round 2) — 2026-12-06 @ `0b68035`

After the nav-interaction fix (cache-bust `?v=3`, label opens dropdown, All Services), QA re-ran the ACs with **automated Chromium** (Playwright) — all pass:

| Check                                                                                | Result |
| ------------------------------------------------------------------------------------ | ------ |
| Dropdown via label click (URL unchanged) + toggle closed                             | Pass   |
| Dropdown via caret + ArrowDown (first item focused) + Esc (refocus)                  | Pass   |
| Mobile drawer opens, focus moves inside, Tab trap (last→first), Esc closes + refocus | Pass   |
| Bottom nav: 5 links <lg, hidden ≥lg                                                  | Pass   |
| Console errors                                                                       | None   |

**Decision: PASS WITH OBSERVATIONS** — all ACs verified (static + automated browser). Observations unchanged: brand/logo naming + variant confirmation (TC-050); placeholder links to not-yet-built service/project detail pages (TASK-010/TASK-012); working tree has uncommitted formatter edits on `index.html`/`partials/header.html` (commit before merge).

---

## TASK-004 — Base UI components

| Field         | Value                                                                         |
| ------------- | ----------------------------------------------------------------------------- |
| Task          | TASK-004 (M1)                                                                 |
| Branch        | `feature/TASK-004-ui-components`                                              |
| Commit tested | `1789972` (working tree has cosmetic formatter edits; functionally identical) |
| Environment   | Windows · Chromium (Playwright)                                               |
| Date          | 2026-12-06                                                                    |
| Round         | 1                                                                             |

### Acceptance Criteria Results

| AC   | Requirement                          | Result       | Evidence                                                                                                                                                                                                                                            |
| ---- | ------------------------------------ | ------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| AC-1 | Component renders consistently       | **Verified** | Playwright: `.btn-primary` orange/ink 16px; `.btn-secondary`/`.btn-sm` surface+border 14px; `.card` radius 12+border; `.form-control` surface+border 16px; `.alert-success` green tint; `.badge-primary` orange tint; hero CTA uses `.btn` (orange) |
| AC-2 | Base ≥16px + comfortable line-height | **Verified** | body `font-size:16px`, `line-height:24px` (ratio 1.50)                                                                                                                                                                                              |

### Commands Run

| Command                                     | Result    |
| ------------------------------------------- | --------- |
| `get_errors` (main.css, index.html)         | No errors |
| Playwright computed-style checks (Chromium) | Pass      |

### Security Review Findings

- Component CSS has no secrets/external URLs. **No issues.**

### Code Review Findings

- Token-driven components: buttons (focus/disabled states), cards, forms (invalid states), alerts, badges, typography helpers. Hero CTAs refactored to `.btn`.
- Observation: body line-height computes 1.5 (Tailwind Preflight overrides main.css 1.6) — comfortable; components to be consumed by M2+ pages.

### Bugs Logged

None.

### Decision

**PASS WITH OBSERVATIONS** — AC-1/AC-2 verified via computed styles in Chromium. Observations: line-height source nuance (1.5 vs 1.6); uncommitted formatter edits (commit before merge).

---

## M2 — Home & About (TASK-005/006/007/008)

| Field         | Value                           |
| ------------- | ------------------------------- |
| Task          | TASK-005..008 (M2)              |
| Branch        | `feature/M2-home-about`         |
| Commit tested | `a0031ae`                       |
| Environment   | Windows · Chromium (Playwright) |
| Date          | 2026-12-06                      |
| Round         | 1                               |

### Acceptance Criteria Results (per task)

| Task     | AC                                                                      | Result       | Evidence                                                                          |
| -------- | ----------------------------------------------------------------------- | ------------ | --------------------------------------------------------------------------------- |
| TASK-005 | hero above fold + CTA; ≥3 value props                                   | **Verified** | h1 + primary CTA→contact; 3 value cards                                           |
| TASK-006 | ≥3 services + ≥3 projects link                                          | **Verified** | 3 service links, 3 project links                                                  |
| TASK-007 | stats reduced-motion; ≥3 testimonials; CTAs; contact                    | **Verified** | stats [50,40,10,5]; 3 testimonials; CTA→contact; phone/email + footer NAP/socials |
| TASK-008 | intro/history/mission/vision/values/achievements/team/images; single h1 | **Verified** | single h1; 3 values; 4 team; 4 achievement stats                                  |

### Commands Run

| Command                              | Result    |
| ------------------------------------ | --------- |
| `get_errors` (index, about, main.js) | No errors |
| `node --check assets/js/main.js`     | Pass      |
| Playwright (both pages, 5 viewports) | Pass      |

### Security Review Findings

- No secrets; images from placehold.co; external links safe. **No issues.**

### Code Review Findings

- Token components reused; stat counter guarded (reduced-motion + IO fallback); shared shell duplicated with identical footer (verified). Good.
- Observations: placeholder images; detail links to not-yet-built pages; brand pending.

### Bugs Logged

None.

### Decision

**PASS WITH OBSERVATIONS** — all M2 ACs verified incl. responsive (no h-scroll 320–1440) and cross-page footer identity. Observations: placeholder images (REQ-116), detail links (TASK-010/TASK-012), brand confirmation (TASK-026).

---

## M3 — Services listing & detail pages (TASK-009, TASK-010)

| Field          | Value                                    |
| -------------- | ---------------------------------------- |
| Task           | TASK-009, TASK-010 (M3)                  |
| Branch         | `feature/M3-services`                    |
| Commits tested | `cb19afb` (listing), `65aa142` (details) |
| Environment    | Windows — Chromium (Playwright)          |
| Date           | 2026-12-06                               |
| Round          | 1                                        |

### Acceptance Criteria Results

| Task     | AC                                          | Result       | Evidence                                                                     |
| -------- | ------------------------------------------- | ------------ | ---------------------------------------------------------------------------- |
| TASK-009 | AC-1 all 5 services appear                  | **Verified** | 5 cards in `services.html`; 5 "View details" links                           |
| TASK-009 | AC-2 View details opens correct detail page | **Verified** | Click on first card ? `/services/web-development.html`, h1 "Web Development" |
| TASK-010 | AC-1 detail content matches listing entry   | **Verified** | h1 identical to listing label on all 5 pages                                 |
| TASK-010 | AC-2 =2 valid related service links         | **Verified** | 3 related cards per page, all siblings resolve                               |
| TASK-010 | AC-3 URL is clean static path               | **Verified** | `/services/<slug>.html` for all 5                                            |

### Commands Run

| Command                                         | Result             |
| ----------------------------------------------- | ------------------ |
| `get_errors` (new pages)                        | No errors          |
| Playwright (8 pages — 4 viewports)              | Pass — no h-scroll |
| Playwright (nav/dropdown/drawer keyboard paths) | Pass               |
| Chromium console capture (listing, detail)      | 0 errors           |

### Security Review Findings

- No secrets, no inline event handlers, no third-party scripts beyond the approved Tailwind CDN + Google Fonts. **No issues.**

### Code Review Findings

- Shared shell duplicated verbatim (header/footer/bottom-nav) with correct relative paths (`../`) on detail pages.
- `aria-current="page"` set once per page in 5 locations (desktop nav link, dropdown item, drawer item, breadcrumb, bottom nav) — verified per page.
- Heading colour fix (BUG-002) applied centrally in `main.css` rather than per-page overrides.
- Observations: placeholder imagery (REQ-116 / BR-024) pending client assets; `projects.html`, `testimonials.html`, `contact.html` still 4xx-by-absence until TASK-011/013/014; brand naming pending TASK-026.

### Bugs Logged

| ID      | Severity | Status |
| ------- | -------- | ------ |
| BUG-002 | Medium   | Closed |

### Decision

**PASS WITH OBSERVATIONS** — all M3 ACs verified in real Chromium at 320/768/1024/1440 (no horizontal scroll on any of the 6 M3 pages), keyboard dropdown + mobile drawer operable, single h1 and unique title per page. Observations: placeholder images, not-yet-built nav targets, brand confirmation.

---

## M4 — Projects listing & detail pages (TASK-011, TASK-012)

| Field          | Value                                    |
| -------------- | ---------------------------------------- |
| Task           | TASK-011, TASK-012 (M4)                  |
| Branch         | `feature/M4-projects`                    |
| Commits tested | `0054cb2` (listing), `8e1eb2a` (details) |
| Environment    | Windows · Chromium (Playwright)          |
| Date           | 2026-12-06                               |
| Round          | 1                                        |

### Acceptance Criteria Results

| Task     | AC                                                           | Result       | Evidence                                                                 |
| -------- | ------------------------------------------------------------ | ------------ | ------------------------------------------------------------------------ |
| TASK-011 | AC-1 category filter shows only matching projects, no reload | **Verified** | "Mobile Apps" → 1 card ("Field Service Mobile App"); URL unchanged       |
| TASK-011 | AC-2 "All" restores the full list                            | **Verified** | 5 cards restored; status text "5 projects shown"                         |
| TASK-011 | AC-3 keyboard-only filtering operable                        | **Verified** | Tab → ArrowRight → Enter filtered to "Fintech Analytics Platform"        |
| TASK-012 | AC-1 detail content matches listing entry                    | **Verified** | h1 identical to listing label on all 5 pages                             |
| TASK-012 | AC-2 external URL opens safely in a new tab                  | **Verified** | `target="_blank"` + `rel="noopener noreferrer"` on project-one live site |
| TASK-012 | AC-3 no optional data → layout intact                        | **Verified** | project-five omits client/date; meta block renders cleanly               |

### Commands Run

| Command                                             | Result             |
| --------------------------------------------------- | ------------------ |
| `node --check assets/js/main.js`                    | Pass               |
| Playwright (listing + 5 detail pages × 4 viewports) | Pass — no h-scroll |
| Playwright (filter click, keyboard, empty state)    | Pass               |
| Chromium console capture (listing, details)         | 0 errors           |

### Security Review Findings

- External project link uses `rel="noopener noreferrer"` (REQ-043 / EC-13). No inline handlers, no new third-party scripts. **No issues.**

### Code Review Findings

- Filter is progressive-enhancement friendly: cards are static HTML, JS only toggles `hidden`; `aria-pressed` + `role="status"` live region announce the result count.
- `.filter-btn` meets 44px target height; `.gallery` uses a 2→3 column grid with lazy-loaded, dimensioned images.
- Shared shell duplicated verbatim with correct `../` paths on detail pages (nav, drawer and footer service links all rewired).
- Observations: placeholder imagery (REQ-116); `testimonials.html` and `contact.html` still absent until TASK-013/014.

### Bugs Logged

None.

### Decision

**PASS WITH OBSERVATIONS** — all M4 ACs verified in real Chromium (no horizontal scroll 320–1440 on 6 M4 pages, filter works without reload, keyboard operable, gallery alts present, external link safe, footer identical to Home). Observations: placeholder images, remaining unbuilt nav targets, brand confirmation.

---

## M4 - Independent verification round 2 (QA pass)

| Field         | Value                                                       |
| ------------- | ----------------------------------------------------------- |
| Task          | TASK-011, TASK-012 (M4)                                     |
| Branch        | `feature/M4-projects`                                       |
| Commit tested | `8e1eb2a` + uncommitted formatter changes (workspace state) |
| Environment   | Windows - Chromium (Playwright)                             |
| Date          | 2026-12-06                                                  |
| Round         | 2 (independent re-run by QA)                                |

### Acceptance Criteria Results

| Task     | AC                                         | Result       | Evidence                                                                       |
| -------- | ------------------------------------------ | ------------ | ------------------------------------------------------------------------------ |
| TASK-011 | AC-1 category filter, no reload            | **Verified** | All 5 category buttons -> exactly 1 matching card each; document URL unchanged |
| TASK-011 | AC-2 "All" restores list                   | **Verified** | 5 cards, status "5 projects shown", `aria-pressed=true` on All                 |
| TASK-011 | AC-3 keyboard-only operable                | **Verified** | ArrowRight/Left cycle, Home/End jump, Space/Enter applies filter               |
| TASK-012 | AC-1 detail matches listing                | **Verified** | 5/5 titles and category badges match listing cards                             |
| TASK-012 | AC-2 external URL opens safely             | **Verified** | project-one live-site link: `target="_blank"` + `rel="noopener noreferrer"`    |
| TASK-012 | AC-3 optional data absent -> layout intact | **Verified** | project-five has Category + Duration only; no gaps, no overflow at 320-1440    |

### Commands Run

| Command                                                      | Result                                                                                |
| ------------------------------------------------------------ | ------------------------------------------------------------------------------------- |
| `node --check assets/js/main.js`                             | Pass                                                                                  |
| Playwright: listing + 5 detail pages x 320/375/768/1024/1440 | Pass - 0 px horizontal overflow everywhere                                            |
| Playwright: 5 filters, All, reset, keyboard Home/End/Arrows  | Pass                                                                                  |
| Playwright: console capture across M4 pages                  | 0 errors (only Tailwind CDN dev warning)                                              |
| Internal link crawl (629 hrefs across 11 pages)              | Pass - only contact.html, testimonials.html, favicon.ico unresolved (out of M4 scope) |
| Static scan: innerHTML/eval/document.write/inline handlers   | None found                                                                            |

### Security Review Findings

- No user input paths (static site); no `innerHTML`/`eval`; external project link correctly hardened with `noopener noreferrer` (EC-13).
- No secrets, tokens or sensitive data in markup or JS.

### Code Review Findings

- Filter is progressive enhancement: static cards, JS only toggles `hidden`; guarded with `if (filterGroup && projectList)` so other pages are unaffected.
- `aria-pressed` + `role="status"` live region + empty-state reset; roving keyboard focus implemented correctly.
- `.filter-btn` 44px min height; `.gallery` responsive 2->3 column grid; all images dimensioned and lazy-loaded.
- Detail pages rewire nav, drawer and footer links with `../` correctly; `aria-current` appears exactly 4x per page (nav link, dropdown item, breadcrumb, bottom nav) - consistent with the M3 convention.
- **BUG-003 (Low, Open):** working tree has uncommitted formatting changes that must be committed before merge.

### Bugs Logged

| ID      | Severity | Status | Title                                           |
| ------- | -------- | ------ | ----------------------------------------------- |
| BUG-003 | Low      | Open   | Uncommitted formatter changes on feature branch |

### Decision

**PASS WITH OBSERVATIONS** - every M4 acceptance criterion re-verified independently in Chromium against the current workspace state (filter without reload, All restores, keyboard operable, detail/listing parity, safe external link, graceful optional content, no horizontal scroll 320-1440, 0 console errors, 629/629 in-scope links resolving). Observations: BUG-003 (Low) uncommitted reformat to commit as housekeeping before merge; placeholder imagery (REQ-116 / TASK-022); `testimonials.html` and `contact.html` still to build (TASK-013/014); `favicon.ico` absent (TASK-017); project-five shows Duration instead of a completion date (REQ-042 is optional).

---

## M4 - BUG-003 retest (QA closure)

| Field       | Value                                                     |
| ----------- | --------------------------------------------------------- |
| Bug         | BUG-003 (Low) - uncommitted formatter changes             |
| Fix commit  | `702f636` (TASK-028), merged into `develop` via `74da2e5` |
| Environment | Windows - Chromium (Playwright) + git                     |
| Date        | 2026-12-06                                                |

### Retest evidence

- `702f636` contains exactly the 7 files named in the bug (main.css, projects.html, project-one..five.html); 135 insertions / 65 deletions.
- Formatting-only proven: each file is **identical after whitespace removal** between `8e1eb2a` and `702f636`.
- `git branch --contains 702f636` -> `develop`, `feature/M4-projects`; working tree clean (only untracked `docs/` and pre-existing `initial_requirement.md`).
- Behaviour on merged `develop`: 5 cards / "5 projects shown"; CCTV filter -> 1 card (Retail Security Rollout); All -> 5; galleries 3 images on project-one and project-five; 0 px overflow at 320/768/1024/1440; 0 console errors.

### Decision

**PASS WITH OBSERVATIONS (unchanged)** - BUG-003 **Closed**; no open bugs remain for TASK-011/TASK-012. Remaining observations are non-defect and already tracked: placeholder imagery (TASK-022), `contact.html`/`testimonials.html` (TASK-013/014), `favicon.ico` (TASK-017).

---

## M5 - Testimonials, Contact, Enquiry form, Contact config (TASK-013..016)

| Field          | Value                                                                                                         |
| -------------- | ------------------------------------------------------------------------------------------------------------- |
| Tasks          | TASK-013, TASK-014, TASK-015, TASK-016 (M5)                                                                   |
| Branch         | `feature/M5-testimonials-contact`                                                                             |
| Commits tested | `49a642d` (testimonials), `7649cab` (form), `c87a4f4` (contact), `01e5bdb`, `393f812` (config cleanup + bust) |
| Environment    | Windows - Chromium (Playwright) + static review                                                               |
| Date           | 2026-12-06                                                                                                    |
| Round          | 1                                                                                                             |

### Acceptance Criteria Results

| Task     | AC                                           | Result       | Evidence                                                                                                 |
| -------- | -------------------------------------------- | ------------ | -------------------------------------------------------------------------------------------------------- |
| TASK-013 | AC-1 2-3 cards desktop, 1 mobile             | **Verified** | 1280px -> 3 cards / 4 groups; 768px -> 2 cards / 5 groups; 375px -> 1 card / 10 groups                   |
| TASK-013 | AC-2 keyboard navigates                      | **Verified** | Focused carousel: Home -> group 1, ArrowRight -> 2, End -> 4                                             |
| TASK-013 | AC-3 reduced motion disables auto-slide      | **Verified** | Default run advanced 1->2 after 6 s; with `prefers-reduced-motion: reduce` status unchanged after 7 s    |
| TASK-014 | AC-1 tel/mailto open device handlers         | **Verified** | `tel:+15550102030` and `mailto:hello@wizi.example` rendered from config                                  |
| TASK-014 | AC-2 Get Directions opens Maps safely        | **Verified** | `https://www.google.com/maps/dir/?api=1&...` with `target="_blank" rel="noopener noreferrer"`            |
| TASK-015 | AC-1 empty submit blocked with inline errors | **Verified** | Summary with 4 links focused; 4 inline errors; 4 `aria-invalid="true"`                                   |
| TASK-015 | AC-2 invalid email/phone show inline errors  | **Verified** | Email format error; phone charset error then 7-15 digit rule; `(+1) 555-010-2030` accepted               |
| TASK-015 | AC-3 valid input shows success (no-send)     | **Verified** | Success panel visible, summary hidden, form reset, focus moved to success                                |
| TASK-015 | AC-4 nothing persisted                       | **Verified** | `localStorage.length === 0`, `sessionStorage.length === 0` after submit                                  |
| TASK-016 | AC-1 config change updates all references    | **Verified** | Single source proven: zero contact literals in any HTML file; every value hydrated from `site-config.js` |
| TASK-016 | AC-2 no hard-coded contact data elsewhere    | **Verified** | Grep across 16 pages + 3 partials: NONE (Home CTA converted to `data-site-href` hooks)                   |

### Commands Run

| Command                                                                      | Result                                            |
| ---------------------------------------------------------------------------- | ------------------------------------------------- |
| `node --check assets/js/main.js` and `site-config.js`                        | Pass                                              |
| Playwright: 16 pages x 320/1440                                              | Pass - 0 px overflow, 1 h1 each, 0 console errors |
| Playwright: carousel controls, keyboard, dots, reduced-motion, 3 breakpoints | Pass                                              |
| Playwright: form empty / invalid / boundary / valid submit, storage probe    | Pass                                              |
| Internal link crawl (903 hrefs, 16 pages)                                    | Pass - only `favicon.ico` unresolved (TASK-017)   |
| Grep for hard-coded NAP/email/social literals                                | Pass - none found                                 |

### Security Review Findings

- Form is client-side only and documented as such (REQ-102); nothing transmitted or stored (REQ-056/103).
- External Get Directions and social links use `rel="noopener noreferrer"` (EC-13, EC-16).
- No `innerHTML`/`eval`; error summary nodes built with `createElement` and `textContent` (no injection surface).
- Message field hint discourages entering secrets; no sensitive data collected in this phase.

### Code Review Findings

- Carousel is progressive enhancement over a scroll-snap track: 1/2/3 cards per view via CSS only; JS adds controls, live status, keyboard and optional auto-slide.
- Auto-slide stops permanently after first user interaction and pauses on hover/focus.
- Form validation centralised in one `fieldMessage` function; errors wired via `aria-describedby`, summary links move focus to the offending field.
- Contact data fully centralised (REQ-117); this is a documented deviation from ADR-008 (content in HTML) accepted because REQ-117 supersedes it for contact values.

### Observations

| ID        | Note                                                                                                                                              | Routed to                    |
| --------- | ------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------- |
| OBS-M5-01 | Footer/contact values are config-hydrated, so with JavaScript disabled the NAP/phone/email/social text is empty (trade-off of REQ-117 vs ADR-008) | TASK-018 (a11y/no-JS review) |
| OBS-M5-02 | Placeholder imagery + placeholder NAP (`OQ-05`)                                                                                                   | TASK-022                     |
| OBS-M5-03 | `favicon.ico` still absent                                                                                                                        | TASK-017                     |
| OBS-M5-04 | Form places no payload anywhere; real submission needs backend (out of scope, section 1.3)                                                        | Product decision at TASK-022 |

### Decision

**PASS WITH OBSERVATIONS** - all M5 acceptance criteria verified in Chromium (carousel responsive counts, keyboard, reduced-motion; contact details and safe external links; full form validation matrix with no persistence; single-source contact config). Observations are non-defect and routed above; no open bugs for TASK-013..016.

---

## M5 - Independent verification round 2 (QA pass)

| Field           | Value                                                              |
| --------------- | ------------------------------------------------------------------ |
| Tasks           | TASK-013, TASK-014, TASK-015, TASK-016 (M5)                        |
| Branch / commit | `feature/M5-testimonials-contact` @ `393f812` (working tree clean) |
| Environment     | Windows - Chromium (Playwright) + static/grep review               |
| Date            | 2026-12-06                                                         |
| Round           | 2 (independent re-run by QA)                                       |

### Acceptance Criteria Results

| Task     | AC                                      | Result       | Evidence                                                                                                                              |
| -------- | --------------------------------------- | ------------ | ------------------------------------------------------------------------------------------------------------------------------------- |
| TASK-013 | AC-1 2-3 cards desktop / 1 mobile       | **Verified** | Measured 3 cards (1280), 2 cards (768), 1 card (375); 4 / 5 / 10 groups                                                               |
| TASK-013 | AC-2 keyboard navigation                | **Verified** | Home -> group 1; ArrowRight -> 2; End -> 4                                                                                            |
| TASK-013 | AC-3 reduced motion disables auto-slide | **Verified** | Default run advanced 1->2 after 6.8 s; reduced-motion run unchanged after 7 s                                                         |
| TASK-014 | AC-1 tel/mailto handlers                | **Verified** | `tel:+15550102030`, `mailto:hello@wizi.example`, address + hours hydrated from config                                                 |
| TASK-014 | AC-2 Get Directions safe                | **Verified** | Maps directions URL, `target="_blank"`, `rel="noopener noreferrer"`; 3 socials alike                                                  |
| TASK-015 | AC-1 empty submit blocked               | **Verified** | Focused summary + 4 jump links, 4 inline errors, 4 `aria-invalid`                                                                     |
| TASK-015 | AC-2 invalid email/phone                | **Verified** | Per-field messages for format, charset, 7-15 digits and min lengths                                                                   |
| TASK-015 | AC-3 valid submit succeeds (no send)    | **Verified** | Success panel shown and focused, summary hidden, form reset                                                                           |
| TASK-015 | AC-4 nothing persisted                  | **Verified** | `localStorage` 0, `sessionStorage` 0 after submission                                                                                 |
| TASK-016 | AC-1 config change propagates           | **Verified** | Overriding `window.wiziConfig` before hydration changed Contact page, Home footer, Home CTA and nested footers with **no HTML edits** |
| TASK-016 | AC-2 no hard-coded contact data         | **Verified** | Grep over 16 pages + 3 partials: NONE                                                                                                 |

### Commands Run

| Command                                                                                    | Result                                                               |
| ------------------------------------------------------------------------------------------ | -------------------------------------------------------------------- |
| Playwright: 16 pages x 320/768/1440                                                        | Pass - 0 px overflow, 1 h1, 0 console errors, identical footer phone |
| Playwright: carousel (controls, dots, keyboard, auto-slide, reduced-motion, 3 breakpoints) | Pass                                                                 |
| Playwright: form (empty, invalid matrix, valid, storage probe, aria wiring)                | Pass                                                                 |
| Playwright + addInitScript: config override propagation                                    | Pass                                                                 |
| PowerShell link crawl (real href attributes only)                                          | 903 links, only `favicon.ico` unresolved (TASK-017)                  |
| Grep for contact literals in markup                                                        | NONE                                                                 |

### Security Review Findings

- No secrets in markup or JS; contact values are placeholders (OQ-05).
- External links (maps, socials) all use `rel="noopener noreferrer"`.
- No `innerHTML`/`eval`; error summary nodes built via `createElement` + `textContent`.
- No persistence of enquiry data (REQ-056/103); form is client-side validation only (REQ-102).

### Code Review Findings

- Carousel and form modules are self-contained and guarded by presence checks, so other pages pay no cost.
- Contact data single-sourced (REQ-117); HTML carries hooks only.
- Observation: without JavaScript the footer/contact values are empty (REQ-117 vs ADR-008 trade-off) - routed to TASK-018.

### Bugs Logged

None - no new defects found in this round.

### Decision

**PASS WITH OBSERVATIONS** - every M5 acceptance criterion independently re-verified in Chromium against a clean `393f812` working tree, including a live config-override proof for REQ-117. No open bugs for TASK-013..016. Observations remain non-defect and routed: JS-dependence of contact values (TASK-018), placeholder imagery/NAP (TASK-022), missing `favicon.ico` (TASK-017).

---

## M6 - SEO, Accessibility, Performance, 404 (TASK-017..020)

| Field            | Value                                                |
| ---------------- | ---------------------------------------------------- |
| Tasks            | TASK-017, TASK-018, TASK-019, TASK-020 (M6)          |
| Branch / commits | `feature/M6-seo-perf-a11y` @ `53b19f8`, `1ab4b71`    |
| Environment      | Windows - Chromium (Playwright) + static/grep review |
| Date             | 2026-12-07                                           |
| Round            | 1                                                    |

### Acceptance Criteria Results

| Task     | AC                                              | Result       | Evidence                                                                                                                                            |
| -------- | ----------------------------------------------- | ------------ | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| TASK-017 | AC-1 unique title/meta/canonical per page       | **Verified** | 17 unique titles + descriptions; 16 unique canonicals; 404 intentionally `noindex` without canonical                                                |
| TASK-017 | AC-2 robots.txt, sitemap.xml, favicon.ico valid | **Verified** | `robots.txt` (7 lines, Sitemap ref), `sitemap.xml` parses with 16 URLs all mapping to files, `favicon.ico` 2,686 bytes referenced site-wide         |
| TASK-018 | AC-1 contrast AA                                | **Verified** | 0 failures across 17 pages after fixes; footer 11.0:1 / 6.6:1, star ratings 5.0:1                                                                   |
| TASK-018 | AC-2 keyboard + visible focus                   | **Verified** | Tab reaches all header/nav/button controls, each with `outline: solid 3px #ea580c`, offset 2px                                                      |
| TASK-018 | AC-3 dynamic UI states announce                 | **Verified** | Drawer `aria-expanded` true/false + Escape close + focus entry; carousel `role=status` live region; form errors `aria-invalid` + `aria-describedby` |
| TASK-019 | AC-2 below-fold lazy                            | **Verified** | 12+ lazy images per page; only header logo + hero eager                                                                                             |
| TASK-019 | AC-3 CLS via explicit dimensions                | **Verified** | 0 images missing width/height on any page                                                                                                           |
| TASK-019 | AC-1 Lighthouse >=90 and LCP <=2.5s             | **Blocked**  | Not measurable in this environment (Play CDN + remote placeholders). Needs the production build at TASK-022                                         |
| TASK-020 | AC-1 branded 404 with home link                 | **Verified** | `404.html` branded hero, single h1, home CTA, 3 helpful links, `noindex`                                                                            |
| TASK-020 | AC-2 no horizontal scroll 320-1920              | **Verified** | 17 pages x 6 widths (320/375/768/1024/1440/1920) = 0 px overflow everywhere                                                                         |

### Defects found and fixed in this milestone

| ID      | Severity | Description                                                                                                                                                                                 | Fix                                                                                                            | Status                |
| ------- | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- | --------------------- |
| BUG-004 | High     | Custom Tailwind `slate` token shadows the default slate scale, so `text-slate-300/400` never applied: footer text computed ink on ink (1:1 contrast, effectively invisible) on all 17 pages | Explicit footer colour rules (slate-300 11.0:1, slate-400 6.6:1) with a comment explaining the token collision | Closed (QA to retest) |
| BUG-005 | Medium   | Star ratings used amber-500 on white (2.15:1) - 9 failures on Testimonials                                                                                                                  | `.rating` now amber-700 (#b45309, 5.0:1)                                                                       | Closed (QA to retest) |
| BUG-006 | Low      | Duplicate `fetchpriority` attribute on the Home hero image (invalid markup)                                                                                                                 | Duplicate removed                                                                                              | Closed (QA to retest) |
| BUG-007 | Medium   | All five project detail pages declared `og:url` = the web-development service URL                                                                                                           | Correct per-project `og:url` + canonical added                                                                 | Closed (QA to retest) |

### Commands Run

| Command                                                             | Result                                                 |
| ------------------------------------------------------------------- | ------------------------------------------------------ |
| Playwright: computed-contrast audit on 17 pages                     | 0 failures (was 9 on testimonials + ink-on-ink footer) |
| Playwright: 17 pages x 6 widths                                     | 0 px horizontal overflow                               |
| Playwright: keyboard tab walk + focus outline capture               | Visible focus on every control                         |
| Playwright: image audit (alt, width/height, loading, fetchpriority) | 0 missing alt, 0 missing dimensions                    |
| PowerShell: sitemap XML parse + target existence                    | 16 URLs, all resolve                                   |
| PowerShell: internal link crawl incl. 404                           | 958 links, 0 unresolved                                |
| Static: title/description/canonical/OG audit                        | All unique and present                                 |

### Security Review Findings

- No new external scripts or dependencies; `robots.txt` allows crawling with no leaks.
- 404 page is `noindex` and excluded from the sitemap.
- Canonical/og URLs use the placeholder domain `https://example.com/` - must be replaced with the real origin at TASK-022.

### Code Review Findings

- SEO assets are consistent and generated per page; sitemap mirrors the real page inventory.
- Contrast fix is centralised in `main.css` with a comment explaining the token collision, so future palette edits do not silently regress it.
- Performance work is limited to what the static/placeholder phase allows; minification and modern image formats need the production build decision.

### Observations

| ID        | Note                                                                                  | Routed to                                          |
| --------- | ------------------------------------------------------------------------------------- | -------------------------------------------------- |
| OBS-M6-01 | Contact values require JS (REQ-117 vs ADR-008)                                        | TASK-022 (accepted trade-off, documented)          |
| OBS-M6-02 | placehold.co imagery / placeholder NAP; WebP/AVIF not applicable until real assets    | TASK-022                                           |
| OBS-M6-03 | Assets unminified (REQ-082) with no build toolchain (ADR-003) - conflicting decisions | **System Architect / PM decision** before TASK-022 |
| OBS-M6-04 | Lighthouse/LCP cannot be measured until a production build exists                     | TASK-021 / TASK-022                                |

### Decision

**PASS WITH OBSERVATIONS for TASK-017, TASK-018, TASK-020** - all their acceptance criteria verified in Chromium/full-page audits, and four defects (BUG-004 High, BUG-005/007 Medium, BUG-006 Low) found and fixed during the pass.

**TASK-019 cannot be signed off**: AC-1 (Lighthouse Perf >= 90, LCP <= 2.5 s) is unmeasurable without the production build, and REQ-080/REQ-082 (WebP/AVIF, minified assets) conflict with ADR-003 (no build toolchain). Recommend the PM re-scope TASK-019 or split its remaining items into TASK-022.

---

## M8 - Navigation & Chat Enhancements (TASK-030 to TASK-034)

**Round:** 1 | **Date:** 2026-12-07 | **QA branch tested:** `feature/TASK-034-chat-content` @ `0ce64d0` (stack includes `ca921f1`, `e02d417`, `5bbbe74`, `8e05c72`, `ff3dc7c`)
**Environment:** Windows | Chromium via Playwright | Node 22 (`node --check`) | PowerShell static audits | static site, no build step, no test framework
**Scope:** REQ-118 to REQ-131 across 17 pages at 320/375/768/1024/1440/1920 | Test cases: `docs/qa/m8-test-cases.md` (TC-206 to TC-246)

### Acceptance Criteria Results

**TASK-030 - Mobile header (centred logo, call action, no hamburger)**

| AC                                                   | Result   | Evidence                                                                                                              |
| ---------------------------------------------------- | -------- | --------------------------------------------------------------------------------------------------------------------- |
| AC-1 logo optically centred + call icon below 1024px | **Pass** | Centre offset **0 px** on 17/17 pages at 320/375/768 (TC-206)                                                         |
| AC-2 no hamburger/drawer in DOM or CSS               | **Pass** | 0 nodes for `[data-menu-toggle], #mobile-menu, .mobile-drawer`; 0 drawer occurrences in `main.css`/`main.js` (TC-208) |
| AC-3 desktop header unchanged                        | **Pass** | At 1024px and above: primary nav `display:flex`, both dropdowns open with 6 items, ESC closes (TC-209)                |
| AC-4 320px no overlap/clip, equal header height      | **Pass** | Call icon 44x44, no overlap, header **64 px** on all pages (TC-210)                                                   |
| AC-5 keyboard + visible focus                        | **Pass** | `outline: solid 3px` on the call action, focusable, no hidden stops (TC-211)                                          |

**TASK-031 - Bottom-sheet submenu component**

| AC                                                                 | Result   | Evidence                                                                                     |
| ------------------------------------------------------------------ | -------- | -------------------------------------------------------------------------------------------- |
| AC-1 sheet opens from the bottom edge with all child links + "All" | **Pass** | 6 rows (All + 5) at 320/375/768; row height 48 px; panel animates up above the nav (TC-214)  |
| AC-2 ESC / backdrop / close, focus returns                         | **Pass** | All three pathways close and restore focus to the trigger (TC-215)                           |
| AC-3 background inert, scroll locked, single overlay               | **Pass** | `sheet-open` lock, one visible sheet at rest, trigger swap replaces content (TC-216, TC-218) |
| AC-4 reduced-motion operable                                       | **Pass** | `animation-name: none`; open/close and status announcements still work (TC-217)              |

**TASK-032 - "More" sheet + active-state mapping**

| AC                                                       | Result   | Evidence                                                                                    |
| -------------------------------------------------------- | -------- | ------------------------------------------------------------------------------------------- |
| AC-1 exactly Home, Services, Projects, More, Contact     | **Pass** | 5 items on 17/17 pages, no 6th button (TC-222)                                              |
| AC-2 More sheet = About + Testimonials, no "All"         | **Pass** | 2 rows, correct relative paths on nested pages (TC-223)                                     |
| AC-3 About/Testimonials mark More active + row highlight | **Pass** | Full mapping table matched expectations on 17 pages, exactly 1 `aria-current` each (TC-224) |
| AC-4 320px labels/icons fit                              | **Pass** | 61x56 px items, no clipping, 0 px overflow (TC-225)                                         |

**TASK-033 - Chat launcher + panel shell**

| AC                                                         | Result   | Evidence                                                                                                                                                                 |
| ---------------------------------------------------------- | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| AC-1 labelled 48px launcher, above nav, not covering CTAs  | **Pass** | 52x52 below 1024px (15 px above nav), 56x56 at 1024px and above; `aria-label="Chat with us"`; `elementFromPoint` at page bottom resolves to the launcher itself (TC-228) |
| AC-2 modal panel, focus in, ESC/close restores focus       | **Pass** | Focus trapped (0 escapes), ESC returns focus to the launcher (TC-230)                                                                                                    |
| AC-3 opening chat closes an open submenu, one overlay only | **Pass** | Verified both directions with correct lock handover (TC-231)                                                                                                             |
| AC-4 no launcher/dead control without JS                   | **Pass** | Static markup contains 0 chat nodes; nav remains plain anchors (TC-232)                                                                                                  |
| AC-5 no render-blocking chat request                       | **Pass** | No external request/script; body inert (0 children) until first open (TC-233)                                                                                            |

**TASK-034 - Chat scripted conversation, routing and disclosure**

| AC                                                | Result   | Evidence                                                                                                                                                    |
| ------------------------------------------------- | -------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| AC-1 scripted greeting + no-live-agent disclosure | **Pass** | Greeting renders; notice states no agent is reading messages (TC-235)                                                                                       |
| AC-2 quick actions route correctly from config    | **Pass** | Enquiry -> `contact.html#enquiry` (nested `../contact.html#enquiry`), `mailto:`, `tel:`; WhatsApp only when configured, with `noopener noreferrer` (TC-236) |
| AC-3 nothing transmitted or persisted             | **Pass** | 0 keys in `localStorage`/`sessionStorage` after interaction (TC-237)                                                                                        |
| AC-4 renders without WhatsApp (D-09 absent)       | **Pass** | 3 actions, no error (TC-238)                                                                                                                                |

### Commands Run

| Command                                                                               | Result                                                                                                                                               |
| ------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| Playwright: 17 pages x 6 widths, header/nav/launcher invariants                       | **102 checks, 0 failures**                                                                                                                           |
| Playwright: active mapping + `aria-current` uniqueness + duplicate-id audit, 17 pages | 0 problems                                                                                                                                           |
| Playwright: `a[target="_blank"]` rel audit, 17 pages                                  | 0 missing `noopener noreferrer`                                                                                                                      |
| Playwright: sheet matrix (3 menus x 3 widths)                                         | 9/9 correct title, row count, focus-in, 0 overflow                                                                                                   |
| Playwright: chat open/content/actions/storage/coordination                            | All expected                                                                                                                                         |
| Playwright: regression (filter, carousel, enquiry validation, dropdowns, counters)    | All pass (filter 5 -> 1 -> 5; carousel 10 slides / 4 groups; 4 inline errors + summary; counters animate to 50/40/10/5, reduced-motion shows finals) |
| Playwright: computed contrast of new UI                                               | Call icon 17.85:1, chevron 4.76:1, launcher icon 6.37:1, sheet text 17.85:1, chat sub 4.76:1, notice 10.35:1, chat actions 6.37:1                    |
| PowerShell: `node --check assets/js/main.js`                                          | exit 0                                                                                                                                               |
| PowerShell: cache-bust audit                                                          | `main.css?v=15` + `main.js?v=15` on 17 pages, 0 stale                                                                                                |

### Security Review Findings

- **No third-party script or request** (OQ-08 Option A): no third-party cookies, no external data processor.
- **No user data persisted or transmitted:** the chat has no input field; 0 keys in both storage APIs after interaction.
- **No injection surface:** all chat strings are static literals; `innerHTML` appears only three times for constant SVG icon markup (`main.js:182, 425, 462`). Cloned nav links are re-created as fresh anchors with `textContent`, so no markup or `role="menuitem"` leakage.
- **Safe external links:** every `target="_blank"` on all 17 pages carries `rel="noopener noreferrer"`.
- **No secrets** in JS; `tel:`/`mailto:` values come from the central config.
- **Deep link** `contact.html#enquiry` is a same-origin anchor (no open redirect).
- **Residual (pre-launch):** placeholder NAP/email still shipped (OQ-05), tracked at TASK-022.

### Code Review Findings

- Net **-1,562 lines** across 21 files (+1,251/-2,813): removing the duplicated drawer from 17 pages and its CSS/JS simplified the shell substantially.
- Sheet and chat duplicate roughly 60 lines of overlay logic each (focus trap, ESC handler, scroll lock). Recommend extracting a shared overlay helper when TASK-029 introduces the build step.
- `main.js` is now 1,062 lines in one deferred file. Acceptable today (zero dependencies, one request) but should be split per module before minification.
- Nav content now has two sources: the header dropdown markup (cloned for Services/Projects) and the hard-coded More items in `main.js`. Acceptable, but it is a small ADR-008 (content-in-HTML) tension worth recording in `system-architecture.md`.
- `markBottomNav()` clears stale `aria-current` before applying the mapping. This fixed the pre-existing defect where `testimonials.html` marked **About** as current.
- No `console.log`, `debugger`, `TODO` or `FIXME` left behind.

### Bugs Logged

| ID      | Severity | Title                                                         | Status |
| ------- | -------- | ------------------------------------------------------------- | ------ |
| BUG-008 | Low      | Bottom-sheet panel overlaps the bottom-nav top border by 1px  | Open   |
| BUG-009 | Low      | "More" bottom-nav item points to About when JS is unavailable | Open   |

### Observations

| ID        | Note                                                                                                                                                     | Routed to                      |
| --------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------ |
| OBS-M8-01 | Projects sheet lists 6 rows that all resolve to `projects.html` (inherited dropdown placeholders)                                                        | TASK-022 / D-02                |
| OBS-M8-02 | Chat shows placeholder email/phone from `site-config.js`                                                                                                 | TASK-022 / OQ-05               |
| OBS-M8-03 | Safe-area insets (`env(safe-area-inset-*)`) declared on nav, sheet, launcher and chat panel but not verifiable headless                                  | Manual device check (TASK-021) |
| OBS-M8-04 | EC-20 on-screen-keyboard behaviour not reproducible in the automated environment                                                                         | Manual device check (TASK-021) |
| OBS-M8-05 | Chat disclosure copy acceptable to QA; owner sign-off still pending                                                                                      | Owner / PM                     |
| OBS-M8-06 | Chat has no message input by design; real agent chat remains a future-phase (backend) item                                                               | PM (requirements section 10)   |
| OBS-M8-07 | `docs/system-architecture.md` + ADRs (ARC-01) still missing                                                                                              | System Architect               |
| OBS-M8-08 | `aria-current` is applied to elements whose JS role is `button` (bottom-nav triggers); valid, but some screen readers may announce "current" on a button | Follow-up polish               |
| OBS-M8-09 | With JS disabled the call action keeps `href="tel:"` (no number): REQ-117 config trade-off                                                               | TASK-022                       |

### Decision

**PASS WITH OBSERVATIONS for TASK-030, TASK-031, TASK-032, TASK-033 and TASK-034.**

- Every acceptance criterion for all five tasks was executed and passed on the committed stack tip `0ce64d0` (102 header/nav checks, 9 sheet-matrix checks, chat and regression suites; 0 failures, 0 console errors).
- The only open defects are **two Low** items (BUG-008 cosmetic 1px overlap, BUG-009 no-JS label mismatch); every other item is a logged observation routed to an existing task.
- **M8 cannot exit to release yet:** ARC-01 (`docs/system-architecture.md` + navigation/chat ADRs) is still missing, and OBS-M8-03/OBS-M8-04 need a real-device pass during TASK-021.
- Manual items **not executed** (recorded, not approved): OBS-M8-03, OBS-M8-04, OBS-M8-05.

### Handoff

- **Task IDs:** TASK-030 to TASK-034 | **Status:** QA Passed with observations
- **Work completed:** Automated + static verification of REQ-118 to REQ-131 across 17 pages and 6 breakpoints; regression of M1 to M6 interactions; contrast, storage and link-safety audits. | **Pending issues:** BUG-008, BUG-009 (Low), OBS-M8-01 to OBS-M8-09.
- **Handoff to:** **Project Manager** (completion gate for TASK-030 to TASK-034, then M8 exit check) and **System Architect** for ARC-01.
- **Next action:** PM applies the completion gate; then **TASK-021** full regression (must include the manual device checks), then TASK-029, then TASK-022 release.
- **Authorization:** merging the stack into `develop` still requires the user's explicit approval.

---

## Round 2 - TASK-035 and TASK-036 (M8 polish / OQ-11 option b)

| Field       | Value                                                                                     |
| ----------- | ----------------------------------------------------------------------------------------- |
| Tasks       | TASK-035 (bottom-nav chevron removal), TASK-036 (chat example conversation + file picker) |
| Branch      | `feature/TASK-036-chat-demo` (stacked on `feature/TASK-035-ui-polish`)                    |
| Commit      | `e2f248e` (TASK-035 = `dc48d2a`)                                                          |
| Environment | Windows, Chromium via Playwright, `file://` local pages, Node v22 for `node --check`      |
| Date        | 2026-12-07                                                                                |
| Diff scope  | 19 files, +328/-53 vs `develop` @ `8195b27`                                               |

### Acceptance criteria

| Task | AC  | Result | Evidence                                                                                                                                                                |
| ---- | --- | ------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 035  | 1   | Pass   | `::after`/`::before` `content: none` on all three triggers at 320/375/768 (TC-247)                                                                                      |
| 035  | 2   | Pass   | Services 6 rows, Projects 6 rows, More 2 rows; `aria-expanded` false->true->false; ESC closes and restores focus (TC-248)                                               |
| 035  | 3   | Pass   | `role=button`, `aria-haspopup=dialog`, `aria-controls=bottom-sheet`, `aria-expanded` retained (TC-249)                                                                  |
| 036  | 1   | Pass   | Collapsed `<details>`, summary "See an example conversation", tag "Example conversation, not a live chat.", exactly 10 messages (5+5) on all 17 pages (TC-251 - TC-254) |
| 036  | 2   | Pass   | Chip "<file> · 1 KB" + persistent note; status announces "It is not uploaded." (TC-256)                                                                                 |
| 036  | 3   | Pass   | Clear resets chip + input, focus returns to input; panel close/reopen shows a clean picker (TC-258)                                                                     |
| 036  | 4   | Pass   | 0 network requests, storage 0/0, no `FileReader`/`fetch`/XHR/`FormData` in source (TC-259)                                                                              |

Edge cases: EC-26 pass (TC-250), EC-27 pass (TC-258), EC-28 pass (TC-257, TC-261), EC-29 pass (TC-262).

### Commands executed

| Check                                                       | Result                                                       |
| ----------------------------------------------------------- | ------------------------------------------------------------ | -------------- | -------- | ------------ | --------------- | ------------------------------------ |
| `node --check assets/js/main.js`                            | exit 0                                                       |
| Playwright sweep, 17 pages at 375px                         | 10 demo messages + picker on every page, 0 console errors    |
| Playwright layout sweep 320/375/768/1440                    | 0 px horizontal overflow                                     |
| Playwright keyboard/AT pass (Tab order, Enter/Space)        | summary toggles, remove button reachable, focus ring visible |
| Playwright file-select/remove/close cycle                   | chip + note correct, 0 requests, storage 0/0                 |
| Playwright no-JS context (`javaScriptEnabled: false`)       | no launcher/widget/demo/picker; page content intact          |
| Static grep: `FileReader                                    | fetch(                                                       | XMLHttpRequest | FormData | localStorage | sessionStorage` | only the explanatory comment matches |
| Static grep: `data-sheet-trigger` / `rotate(225deg)` in CSS | 0 matches                                                    |
| Cache-bust audit                                            | `?v=17` on 34 refs, 0 stale versions                         |

No automated test suite exists in this repository (`package.json` and `composer.json` absent), so verification is browser-executed plus static review; every result above was executed in this round.

### Security review (diff-based)

- No user input is rendered as HTML: the transcript and file name are written with `textContent`; no `innerHTML`, no `{!! !!}` equivalents.
- No file API use: `input.files[0]` metadata only (`name`, `size`); no `FileReader`/`URL.createObjectURL`, no `FormData`, no network call, no storage write - REQ-133 and REQ-079/085/106 upheld.
- No new auth, CSRF, IDOR or upload-path surface (static site, no backend).
- The picker has no `accept` filter; acceptable because nothing is transmitted (EC-28 verified).

### Code review findings

- Correctness: demo and picker are built inside `buildChat()` and therefore absent without JS (EC-29 holds naturally).
- Picker reset happens in `closeChat()` and on chip removal, so no stale `FileList` survives (EC-27).
- Minor: `chatDemoMessages` indentation is inconsistent for the last two entries; the fix exists in the working tree but is **uncommitted** (branch tip must equal the tested code).
- Minor: `.chat-attach-clear` 32px vs the 44px pattern elsewhere (BUG-011).
- Minor: `.chat-demo-summary { display: flex }` suppresses the native disclosure marker (BUG-010).
- No duplicated logic introduced; the 17 page fragments stay in sync (cache-bust bumped everywhere).

### Bugs

| ID      | Severity | Title                                                                 |
| ------- | -------- | --------------------------------------------------------------------- |
| BUG-010 | Low      | Chat example-conversation summary shows no visual expand indicator    |
| BUG-011 | Medium   | Chat attachment chip remove button is 32x32px (below the 44px target) |

Previously open: BUG-008 (Low), BUG-009 (Low) - unchanged, not in this diff.

### Decision

**FAIL for TASK-035 + TASK-036** (TASK-035 alone would pass; TASK-036 carries an open Medium defect).

- Every acceptance criterion for both tasks was executed and passed.
- BUG-011 (Medium) breaches REQ-073's 44px touch-target rule for one new control; BUG-010 (Low) is a discoverability defect in the new demo summary.
- Both fixes are CSS-only and small; a retest of TASK-036 alone is sufficient.

### Handoff

- **Task IDs:** TASK-035, TASK-036 | **Status:** QA Failed (TASK-035 effectively passed; TASK-036 blocked by BUG-011)
- **Work completed:** Full AC + edge-case execution on 17 pages, 4 viewports, keyboard, no-JS and network/storage verification. | **Pending issues:** BUG-010 (Low), BUG-011 (Medium), uncommitted whitespace change in `assets/js/main.js`.
- **Handoff to:** **Frontend Developer** (fix BUG-010 and BUG-011, commit the pending formatting change).
- **Next action:** Developer fixes + reports; QA retests TASK-036 at the new commit and re-issues the decision.
- **Authorization:** any merge into `develop` still requires the user's explicit approval.

---

## Round 3 - TASK-035/036 retest + TASK-037 to TASK-041 (M9 messenger chat panel)

| Field       | Value                                                                                      |
| ----------- | ------------------------------------------------------------------------------------------ |
| Tasks       | TASK-035, TASK-036 (retest) and TASK-037, TASK-038, TASK-039, TASK-040, TASK-041 (M9)      |
| Branch      | `feature/TASK-037-messenger-panel` (stacked on `feature/TASK-036-chat-demo`)               |
| Commit      | `6de36dc` (TASK-037 `7fa5efa`, TASK-038 `bf2bf12`, TASK-039 `8172933`, TASK-040 `5d444cc`) |
| Environment | Windows, Chromium via Playwright, `file://` pages, 320/375/768/1440; Node v22              |
| Date        | 2026-12-07                                                                                 |
| Diff scope  | 19 files, +568/-179 vs `develop` @ `8195b27`                                               |
| Test cases  | `docs/qa/m9-test-cases.md` (TC-265 to TC-300)                                              |

### Acceptance criteria

| Task | AC  | Result         | Evidence                                                                                                                                             |
| ---- | --- | -------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| 035  | 1-3 | Pass           | Chevron `content: none` on all three triggers at 320/375/768; sheets 6/6/2 rows, `aria-expanded` toggles, focus restored (TC-265/266)                |
| 036  | 1   | Pass (amended) | 10 messages + persistent demo label verified; the v1.5 collapsed-`<details>` presentation is superseded by approved REQ-132 v1.6 (TC-267, OBS-M9-05) |
| 036  | 2   | Pass           | Chip "name · KB", not-uploaded note, status announcement (TC-268)                                                                                    |
| 036  | 3   | Pass           | Clear + close/reopen discard the selection (TC-269)                                                                                                  |
| 036  | 4   | Pass           | 0 requests, storage 0/0 (TC-270)                                                                                                                     |
| 037  | 1   | Pass           | Avatar "W" + "TechWizi Team" + label inside `.chat-head`; label still visible after scrolling the thread to the oldest message (TC-273/274)          |
| 037  | 2   | Pass           | No "online"/"typing"/"last seen"; no WhatsApp/Messenger marks (TC-276)                                                                               |
| 037  | 3   | Pass           | Reopen re-renders the label, status announces "Chat opened", focus returns to the launcher (TC-275)                                                  |
| 037  | 4   | Pass           | 320/375/768/1440 header fits, label on one line, 0 overflow (TC-273/283)                                                                             |
| 038  | 1   | Pass           | Exactly 10 bubbles in one scroll container, opens at the newest message (TC-279)                                                                     |
| 038  | 2   | Pass           | 5 team left / 5 visitor right, sender label + static timestamp on every bubble (TC-280)                                                              |
| 038  | 3   | Pass           | 700-char unbroken string wraps, 0 px overflow at 320 (TC-281)                                                                                        |
| 038  | 4   | Pass           | Reduced motion: no animation, instant scroll (TC-282)                                                                                                |
| 039  | 1   | Pass           | Enquiry/Email/Call each 44px high (TC-284)                                                                                                           |
| 039  | 2   | Pass           | WhatsApp only when configured, `target=_blank` + `rel="noopener noreferrer"` (TC-285)                                                                |
| 039  | 3   | Pass           | Nested page → `../contact.html#enquiry`, anchor present (TC-286)                                                                                     |
| 039  | 4   | Pass           | Keyboard focus with 3px ring on every strip link (TC-287)                                                                                            |
| 040  | 1   | Pass           | Field + send disabled; note visible and `aria-describedby`-linked to the field (TC-289)                                                              |
| 040  | 2   | Pass           | Typing/Enter: field stays empty, bubble count stays 10, storage 0/0 (TC-290)                                                                         |
| 040  | 3   | Pass           | Composer attach: chip + note, 44x44 remove, nothing transmitted (TC-291)                                                                             |
| 040  | 4   | Pass           | Close/reopen discards draft and file (TC-292)                                                                                                        |
| 041  | 1   | Pass           | 13 computed contrast pairs all >= 4.5:1 (min 4.52 avatar, 5.18 label) (TC-294)                                                                       |
| 041  | 2   | Pass           | Reduced motion: `animation-name: none`, instant scroll (TC-295)                                                                                      |
| 041  | 3   | Pass           | JS disabled context: no launcher/widget/thread/composer; content intact (TC-296)                                                                     |
| 041  | 4   | Pass           | Keyboard journey thread → strip → attach → close, 3px rings at each stop (TC-297)                                                                    |

### Commands executed

| Check                                                    | Result                                                                                                                          |
| -------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| `node --check assets/js/main.js`                         | exit 0                                                                                                                          |
| 17 pages x 375px, chat open                              | 10 bubbles, 5 team, label, >= 3 strip links, disabled composer, thread at bottom, 0 overflow, 0 console errors - **0 failures** |
| Layout sweep 320/375/768/1440                            | panel 320/375/768 full-height + 384x512 card; panel/document overflow 0; note and bar fully visible                             |
| Bubble geometry + timestamps                             | 5/5 alignment, times 10:24 to 10:37                                                                                             |
| Picker cycle (select / unsupported type / clear / close) | chip, note, status, focus return, reset - 0 requests, storage 0/0                                                               |
| Composer negative test                                   | typing + Enter: no bubble, no storage, no delivery claim                                                                        |
| Contrast audit (13 pairs)                                | all >= 4.5:1 (lowest 4.52)                                                                                                      |
| Reduced-motion emulation                                 | no animation, `scroll-behavior: auto`                                                                                           |
| No-JS browser context                                    | no chat UI rendered; single `h1`, page usable                                                                                   |
| Overlay interplay (REQ-127)                              | sheet → chat: sheet hides, `sheet-open` cleared, one overlay visible                                                            |
| Structure audit                                          | 1 dialog, 1 `aria-modal`, 1 live region, 1 file input, 0 duplicate ids                                                          |
| Cache-bust audit                                         | `?v=19` on 34 refs, 0 stale                                                                                                     |

### Security review (diff-based)

- No user input reaches an HTML sink: the thread, chip and metadata are written with `textContent`; the only `innerHTML` uses are static SVG icon strings.
- No transport or storage API anywhere in the script: grep for `fetch(`, `XMLHttpRequest`, `FileReader`, `createObjectURL`, `FormData`, `localStorage`, `sessionStorage` returns **0 matches**; measured 0 requests and 0 storage keys across a full open/attach/clear/close cycle.
- No file reading: only `input.files[0].name` / `.size` are read (REQ-133 upheld).
- No new external resources or cookies; the panel adds no third-party script (REQ-079/085/106 upheld).
- Config-driven `mailto:`/`tel:` values; the WhatsApp action (when configured) opens with `rel="noopener noreferrer"` (REQ-107).

### Code review findings

- Correctness: rendering is lazy and idempotent (`data-chat-rendered` guards), so re-opening the panel does not duplicate the thread, strip or composer.
- `closeChat()` was correctly re-scoped from the old body container to the whole panel when the picker moved into the composer - the reset still works (TC-292).
- Removal is clean: `.chat-demo*`, `.chat-msg`, `.chat-notice`, `.chat-actions`, `.chat-action*` and the double safe-area padding are gone; no orphaned selectors found by grep.
- The scroll-to-newest call was moved _after_ the panel is un-hidden - otherwise the container has no measurable height (bug found and fixed during development).
- Minor: the send button lacks an `aria-describedby` to the note (OBS-M9-01); the dialog name changed to "TechWizi Team" (OBS-M9-03); `.chat-bubble` computes `transition-property: all` with 0 s (OBS-M9-04).

### Bugs

| ID      | Severity | Title                                                                     | Status                      |
| ------- | -------- | ------------------------------------------------------------------------- | --------------------------- |
| BUG-010 | Low      | Chat demo summary had no expand indicator                                 | **Closed (superseded)**     |
| BUG-011 | Medium   | Attachment remove button was 32x32px                                      | **Closed** (44x44 verified) |
| BUG-012 | Low      | Uncommitted formatting change on `assets/js/main.js` (tip != tested tree) | Open                        |

Previously open: BUG-008 (Low, unchanged), BUG-009 (Low, unchanged).

### Observations

| ID        | Observation                                                                                       | Route            |
| --------- | ------------------------------------------------------------------------------------------------- | ---------------- |
| OBS-M9-01 | Disabled send button has its own `aria-label` but no `aria-describedby` to the composer note      | Follow-up polish |
| OBS-M9-02 | Disabled composer controls are skipped by Tab (native semantics) - accepted against TASK-040 AC-1 | None             |
| OBS-M9-03 | Dialog accessible name is "TechWizi Team" (visible `h2`) rather than "Chat with Wizi"             | Follow-up polish |
| OBS-M9-04 | `.chat-bubble` computes `transition-property: all` with a 0 s duration                            | None             |
| OBS-M9-05 | TASK-036 AC-1's v1.5 presentation clause is superseded by approved REQ-132 v1.6                   | **PM decision**  |

### Decision

**PASS WITH OBSERVATIONS for TASK-035, TASK-036, TASK-037, TASK-038, TASK-039, TASK-040 and TASK-041.**

- Every acceptance criterion for the seven In-Review tasks was executed and passed at `6de36dc`; the only judgement call is TASK-036 AC-1, whose presentation clause was replaced by the approved v1.6 amendment (OBS-M9-05).
- No open Critical, High or Medium bug: BUG-011 is closed after re-measurement, BUG-010 is closed as superseded, and the only new defect is BUG-012 (Low, formatting/traceability).
- Manual items not executed (recorded, not approved): real-device safe-area/keyboard checks (OBS-M8-03/04) and the on-screen keyboard behaviour at 320px (EC-32) - carried into TASK-021.

### Handoff

- **Task IDs:** TASK-035 to TASK-041 | **Status:** QA Passed with observations
- **Work completed:** 36 test cases executed (TC-265 to TC-300) across 17 pages, 4 viewports, keyboard, no-JS, reduced-motion, network and storage verification | **Pending issues:** BUG-012 (Low housekeeping), OBS-M9-01/03 polish, OBS-M9-05 PM decision on TASK-036 closure
- **Handoff to:** **Project Manager** (completion gate for TASK-035 to TASK-041, M9 exit check) and **Frontend Developer** for BUG-012 if the merge is approved first
- **Next action:** PM records the QA decision, resolves OBS-M9-05, then TASK-021 full regression (including the device-only checks), TASK-029, TASK-022
- **Authorization:** merging `feature/TASK-037-messenger-panel` and the TASK-035/036 stack into `develop` requires the user's explicit approval
