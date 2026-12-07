# Bug Reports — TechWizi Static Business Portfolio

| Field       | Value      |
| ----------- | ---------- |
| Document ID | QA-BUG-001 |
| Version     | 1.0        |

## Open Bug Summary

| Critical | High | Medium | Low | Total |
| -------- | ---- | ------ | --- | ----- |
| 0        | 0    | 0      | 0   | 0     |

**No open defects — BUG-001 (TASK-003) closed on retest.**

## Observations (not defects — out of TASK-001 scope)

| ID      | Observation                                                                                                                                                        | Scope                       | Disposition                                                            |
| ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------- | ---------------------------------------------------------------------- |
| OBS-001 | `favicon.ico` is referenced in `index.html` but not yet present (404).                                                                                             | TASK-017 (SEO assets)       | Expected; track in TASK-017                                            |
| OBS-002 | `og:url` is `https://example.com/` placeholder.                                                                                                                    | TASK-017                    | Expected; finalize in TASK-017                                         |
| OBS-003 | Tailwind delivered via Play CDN (dev tool; console notice + not production-minified).                                                                              | TASK-019 / decision         | Expected; compiled CSS in TASK-019                                     |
| OBS-004 | Working tree has uncommitted reformatting (Prettier-style) on the TASK-001 files; the reformat is **not** in commit `02830f7`. Cosmetic only (no semantic change). | Process                     | Recommend committing the reformat so the commit matches the filesystem |
| OBS-005 | Duplicated-fragment model: future pages must copy `partials/*` and set `aria-current` per page — divergence risk.                                                  | Maintainability (TASK-002)  | Mitigate by always copying the canonical partials                      |
| OBS-006 | Only `index.html` exists; AC-1 "header/footer identical across pages" cannot be fully verified until more pages are built.                                         | Scope (TASK-002)            | Verify cross-page identity in later page tasks                         |
| OBS-007 | Mobile menu toggle button is non-functional (drawer/bottom-nav wiring is TASK-003).                                                                                | TASK-003                    | Expected; implement in TASK-003                                        |
| OBS-008 | Footer contact details + social URLs are placeholders.                                                                                                             | OQ-05 / TASK-016 / TASK-022 | Expected; wire via centralized config + real data                      |
| OBS-009 | Working tree has uncommitted reformatting (Prettier-style) on TASK-002 files; not in commit `259c59e`. Cosmetic only.                                              | Process                     | Commit the reformat before merge                                       |

## Bugs

### BUG-001: Desktop dropdown menus visible on initial page load

| Field            | Value                                 |
| ---------------- | ------------------------------------- |
| Related Task     | TASK-003                              |
| Requirement / AC | REQ-065 / AC-3                        |
| Severity         | High                                  |
| Priority         | P1                                    |
| Status           | Closed                                |
| Branch / Commit  | feature/TASK-003-navigation @ 0a1fb97 |
| Found            | 2026-12-06                            |

**Description:** The Services and Projects dropdown `<ul class="dropdown-menu">` elements render without the `hidden` attribute and the JS never hides them on init, so both menus are visible (absolutely positioned, overlapping page content) on desktop page load.

**Steps to Reproduce:**

1. Open `index.html` at desktop width (≥1024px).
2. Observe the primary navigation.

**Expected:** Dropdown menus collapsed on load; opened only via their toggle/keyboard.

**Actual:** Both Services and Projects dropdown panels are visible immediately (overlapping hero content); `aria-expanded="false"` contradicts the visible state.

**Evidence:** `index.html:127`, `index.html:197`, `partials/header.html:57`, `partials/header.html:127` — `<ul ... class="dropdown-menu" role="menu">` lacks `hidden`; `assets/css/main.css:186` hides only `.dropdown-menu[hidden]`; `assets/js/main.js` sets `menu.hidden` only on interaction (≈L119–139), never at init.

**Impact:** Prominent visual defect on all desktop pages; dropdowns appear broken.

**Suggested Resolution:** Add the `hidden` attribute to both dropdown `<ul>` elements in `index.html` and `partials/header.html` (or set `menu.hidden = true` on init in main.js). Re-verify `aria-expanded` state.

**Retest History:** 2026-12-06 @ `33034b2` — **PASS / Closed**. Both dropdown `<ul>` now have `hidden` (`index.html:127,197`; `partials/header.html:57,127`); `main.js` syntax OK; `get_errors` clean. Menus collapsed on load; `aria-expanded` now consistent.

### BUG-002: Hero headings render in dark ink on gradient background

| Field            | Value                                     |
| ---------------- | ----------------------------------------- |
| Related Task     | TASK-009 (found while verifying M3 pages) |
| Requirement / AC | REQ-071 (contrast) / NFR accessibility    |
| Severity         | Medium                                    |
| Priority         | P2                                        |
| Status           | Closed                                    |
| Branch / Commit  | feature/M3-services @ `cb19afb`           |
| Found            | 2026-12-06                                |

**Description:** Page-hero `<h1>`/`<h2>` on gradient sections computed `color: rgb(15, 23, 42)` (ink) instead of inherited white.

**Steps:** Load `index.html`, `about.html` or any `services/*.html`; inspect computed colour of the hero `h1`.

**Expected:** White heading text (`#ffffff`) on the `#9a3412 → #c2410c` gradient, contrast ≥ 4.5:1.

**Actual:** Ink heading on dark orange gradient — contrast ≈ 1.9:1, WCAG AA failure. `assets/css/main.css` `h1…h6 { color: var(--color-ink) }` overrode the section-level `text-white` utility.

**Evidence:** Chromium computed style before fix: `rgb(15, 23, 42)` for `index.html`, `about.html`, `services.html`, and all 5 detail pages.

**Impact:** Readability/contrast defect on every page hero (Home, About, Services, 5 detail pages).

**Suggested Resolution:** Change the shared heading rule to `color: inherit` so headings follow their section context, and bump the CSS cache-bust.

**Retest History:** 2026-12-06 @ `cb19afb` — **PASS / Closed**. `main.css` heading rule now `color: inherit`; cache-bust bumped to `v=6`; all 8 pages re-measured `rgb(255, 255, 255)` for the hero `h1`, and in-page `h2` on white sections still `rgb(15, 23, 42)`.

### BUG-003: Uncommitted formatter changes on feature branch

| Field            | Value                                              |
| ---------------- | -------------------------------------------------- |
| Related Task     | TASK-011, TASK-012                                 |
| Requirement / AC | REQ-119 (consistent, reviewable changes)           |
| Severity         | Low                                                |
| Priority         | P2                                                 |
| Status           | Closed                                             |
| Branch / Commit  | feature/M4-projects @ `702f636` (merged `74da2e5`) |
| Found            | 2026-12-06                                         |

**Description:** The branch head does not contain all working-tree changes; a Prettier-style reformat touched 7 files after the TASK-011/TASK-012 commits.

**Steps to Reproduce:** `git status --short` on `feature/M4-projects`.

**Expected:** Clean working tree at the commit that will be merged.

**Actual:** Modified (uncommitted): `assets/css/main.css`, `projects.html`, `projects/project-one.html` … `project-five.html` — 135 insertions / 66 deletions, all formatting (attribute wrapping, line reflow, trailing blank line).

**Evidence:** `git diff --stat` output; diff review shows no semantic change. `initial_requirement.md` is also modified but is intentionally untracked-from-scope source material.

**Impact:** Merging now would either drop the formatting or merge an unverified-on-disk state; review history becomes inconsistent with the tree.

**Suggested Resolution:** Raise a housekeeping task (mirroring TASK-023/024/025/027) and commit the reformatting on `feature/M4-projects` before the merge, then re-verify. Verified behaviour is unaffected: all M4 checks were re-run against the current working tree and passed.

**Retest History:** 2026-12-06 @ `702f636` (merged to `develop` in `74da2e5`) — **PASS / Closed**.

- Fix verified: commit `702f636` "TASK-028: commit M4 reformatting (housekeeping)" contains exactly the 7 reported files (main.css, projects.html, project-one…five.html), 135 insertions / 65 deletions.
- Formatting-only proven: for each of the 7 files, content at `8e1eb2a` and at `702f636` is **identical after whitespace removal** — no semantic change.
- `git branch --contains 702f636` → `develop`, `feature/M4-projects`; `git status --short` clean apart from the intentional untracked `docs/` and pre-existing `initial_requirement.md`.
- Behaviour regression on merged `develop`: listing shows 5 cards / "5 projects shown"; CCTV filter → 1 card (Retail Security Rollout), All → 5; project-one and project-five galleries 3 images each; 0 px horizontal overflow at 320/768/1024/1440; 0 console errors.

### Observation (not a defect): `favicon.ico` referenced but absent

Every page links `<link rel="icon" href="favicon.ico">` while no `favicon.ico` exists in the repo (browser logs a failed fetch). Pre-existing since TASK-001 and already inside **TASK-017** (SEO assets) scope — recorded for traceability, not filed as a separate bug.

## Bug Template (for future use)

```markdown
### BUG-001: <Title>

| Field            | Value                                                |
| ---------------- | ---------------------------------------------------- |
| Related Task     | TASK-001                                             |
| Requirement / AC | REQ-001 / AC-2                                       |
| Severity         | Critical / High / Medium / Low                       |
| Priority         | P1 / P2 / P3 / P4                                    |
| Status           | Open / Retest Pending / Closed / Reopened / Deferred |
| Branch / Commit  | feature/TASK-001-slug @ abc1234                      |
| Found            | YYYY-MM-DD                                           |

**Description / Steps / Expected / Actual / Evidence / Impact / Suggested Resolution / Retest History**
```

### BUG-004: Footer text invisible - custom `slate` token shadows Tailwind slate scale

| Field            | Value                                |
| ---------------- | ------------------------------------ |
| Related Task     | TASK-018                             |
| Requirement / AC | REQ-097 / AC-1                       |
| Severity         | High                                 |
| Priority         | P1                                   |
| Status           | Closed                               |
| Branch / Commit  | feature/M6-seo-perf-a11y @ `53b19f8` |
| Found            | 2026-12-07                           |

**Description:** Footer and footer-bar text rendered ink (#0f172a) on an ink background - a 1:1 contrast ratio, i.e. invisible.

**Steps:** Load any page; inspect computed colour of `footer p` / `footer span`.

**Expected:** Light text on the dark footer (>= 4.5:1).

**Actual:** `color: rgb(15, 23, 42)` on `background-color: rgb(15, 23, 42)`.

**Evidence:** Computed-style probe: footer colour rgb(203,213,225) after fix, rgb(15,23,42) before. Root cause: the inline Tailwind config defines `slate: "#334155"`, replacing the default slate scale, so `text-slate-300` / `text-slate-400` utilities are never generated and colour inherits from `body`.

**Impact:** All 17 pages; footer NAP, quick links, services column and copyright were unreadable for sighted users.

**Suggested Resolution:** Add explicit footer colour rules in `main.css` (slate-300 11.0:1, slate-400 6.6:1) and keep a comment explaining the token collision.

**Retest History:** Fixed in `53b19f8`; independently re-measured 2026-12-07 - footer 11.0:1, footer paragraphs 6.6:1, 0 contrast failures across 17 pages. **Closed.**

### BUG-005: Star ratings below AA contrast

| Field            | Value                                |
| ---------------- | ------------------------------------ |
| Related Task     | TASK-018                             |
| Requirement / AC | REQ-097 / AC-1                       |
| Severity         | Medium                               |
| Priority         | P2                                   |
| Status           | Closed                               |
| Branch / Commit  | feature/M6-seo-perf-a11y @ `1ab4b71` |
| Found            | 2026-12-07                           |

**Description:** Testimonial star ratings used amber-500 (#f59e0b) on white: 2.15:1, failing AA (9 occurrences).

**Expected:** >= 4.5:1 for normal-size text/glyphs.

**Actual:** 2.15:1.

**Evidence:** Computed-contrast audit on `testimonials.html`: 9 failures, all `.rating span`.

**Impact:** Rating information unreadable for low-vision users.

**Suggested Resolution:** Darken to amber-700 (#b45309).

**Retest History:** Fixed in `1ab4b71`; re-measured 5.02:1 on white; 0 contrast failures across 17 pages. **Closed.**

### BUG-006: Duplicate `fetchpriority` attribute on Home hero image

| Field            | Value                                |
| ---------------- | ------------------------------------ |
| Related Task     | TASK-019                             |
| Requirement / AC | REQ-084                              |
| Severity         | Low                                  |
| Priority         | P3                                   |
| Status           | Closed                               |
| Branch / Commit  | feature/M6-seo-perf-a11y @ `1ab4b71` |
| Found            | 2026-12-07                           |

**Description:** The Home hero `<img>` carried `fetchpriority="high"` twice (lines 452 and 455), which is invalid HTML.

**Expected:** Each attribute appears once.

**Actual:** Duplicate attribute.

**Impact:** Markup validity only; browsers use the first occurrence so behaviour was unaffected.

**Suggested Resolution:** Remove the duplicate.

**Retest History:** Fixed in `1ab4b71`. **Closed.**

### BUG-007: Project detail pages declared the wrong og:url

| Field            | Value                                |
| ---------------- | ------------------------------------ |
| Related Task     | TASK-017                             |
| Requirement / AC | REQ-092 / AC-1                       |
| Severity         | Medium                               |
| Priority         | P2                                   |
| Status           | Closed                               |
| Branch / Commit  | feature/M6-seo-perf-a11y @ `53b19f8` |
| Found            | 2026-12-07                           |

**Description:** All five `projects/project-*.html` pages advertised `og:url = https://example.com/services/web-development.html` (left over from cloning the service template), and none had a canonical URL.

**Expected:** Per-page `og:url` and canonical matching the page path.

**Actual:** Wrong og:url on 5 pages; no canonical anywhere.

**Impact:** Social shares and search engines would attribute project pages to the Web Development service page.

**Suggested Resolution:** Set per-project og:url and add canonical links to all pages.

**Retest History:** Fixed in `53b19f8`; audit shows 16 unique canonicals and unique og:url per page. **Closed.**

### BUG-008: Bottom-sheet panel overlaps the bottom-nav top border by 1px

| Field            | Value                                                           |
| ---------------- | --------------------------------------------------------------- |
| Related Task     | TASK-031                                                        |
| Requirement / AC | REQ-121 (sheet opens above the bottom navigation)               |
| Severity         | Low                                                             |
| Priority         | P4                                                              |
| Status           | Open                                                            |
| Branch / Commit  | feature/TASK-031-bottom-sheet @ `e02d417` (stack tip `0ce64d0`) |
| Found            | 2026-12-07                                                      |

**Description / Steps to Reproduce:** Open any page at 375px, tap Services in the bottom nav, wait for the slide-in to finish, then compare the panel's bottom edge with the nav's top edge (measured 724px vs 723px at 780px viewport height).

**Expected:** The sheet's bottom edge sits flush above the bottom navigation (or clears its 1px border).

**Actual:** The panel's bottom edge overlaps the nav's `border-top` by exactly 1px, so the separator line is hidden while a sheet is open.

**Evidence:** Playwright geometry, 375x780 viewport: `.sheet-panel` bottom = 724, `.bottom-nav` top = 723 (gap = -1). Same at 320 and 768. Nav remains fully visible and tappable (sheet z-45 < nav z-50).

**Impact:** Cosmetic only; no functional, accessibility or SEO impact. The nav border is not a required visual affordance.

**Suggested Resolution:** Use `bottom: calc(3.75rem + env(safe-area-inset-bottom, 0px))` (3.5rem nav + 1px border) or `calc(3.5rem + 1px + env(...))` in `.sheet-panel`.

**Retest History:** - (Open, round 1)

### BUG-009: "More" bottom-nav item points to About when JS is unavailable

| Field            | Value                                                         |
| ---------------- | ------------------------------------------------------------- |
| Related Task     | TASK-032                                                      |
| Requirement / AC | REQ-074 / EC-21 (no misleading fallback controls)             |
| Severity         | Low                                                           |
| Priority         | P3                                                            |
| Status           | Open                                                          |
| Branch / Commit  | feature/TASK-032-more-sheet @ `5bbbe74` (stack tip `0ce64d0`) |
| Found            | 2026-12-07                                                    |

**Description:** Disable JavaScript (browser setting or DevTools), open any page at < 1024px, then activate the bottom-nav item labelled "More".

**Expected:** A control labelled "More" either does nothing harmful or leads somewhere consistent with its label; EC-21 expects no dead or misleading controls.

**Actual:** The item is an `<a href="about.html">` labelled "More". With JS the sheet correctly offers About **and** Testimonials; without JS only About is reachable from that item, and the label does not describe the destination.

**Evidence:** Static markup `<a href="about.html" class="bottom-nav-link" data-sheet-menu="more"><span>More</span>`; JS adds `role="button"`, `aria-haspopup`, `aria-expanded` and intercepts the click.

**Impact:** Mobile visitors without JS lose the Testimonials entry point from the navigation (still reachable from the footer) and see a label that mismatches its destination.

**Suggested Resolution:** Either accept as a documented progressive-enhancement trade-off (add a note to the fragment comment + EC-21), or point the no-JS fallback at the About page and label it "About" until JS upgrades the label - the latter avoids the mismatch but leaves a relabel flash.

**Retest History:** - (Open, round 1)

---

### BUG-010: Chat example-conversation summary shows no visual expand indicator

| Field            | Value                                       |
| ---------------- | ------------------------------------------- |
| Related Task     | TASK-036                                    |
| Requirement / AC | REQ-132 (collapsed control discoverability) |
| Severity         | Low                                         |
| Priority         | P3                                          |
| Status           | **Closed (superseded)**                     |
| Branch / Commit  | feature/TASK-036-chat-demo @ `e2f248e`      |
| Found            | 2026-12-07                                  |

**Description:** The collapsed "See an example conversation" control rendered as plain bordered text with no disclosure triangle or chevron, so it did not visually read as expandable.

**Steps to Reproduce:** Open any page at 375px, activate the chat launcher, look at the example-conversation block.

**Expected:** A visible affordance (triangle, chevron or "+") indicating the control expands.

**Actual:** No marker is painted. `.chat-demo-summary` set `display: flex`, which suppresses the native `::marker` that Chrome would otherwise draw for a `<summary>`.

**Evidence:** Computed `list-style-type: disclosure-closed` but `display: flex`; text inset measured 14px vs 17px for a default `<summary>` with the same padding; `getComputedStyle(summary,'::after').content` was `none` before the fix.

**Impact:** Visitors may not discover the 10-message demo the client asked for; keyboard and screen-reader users were unaffected (summary is focusable and announced as a disclosure).

**Suggested Resolution:** Was: add an explicit indicator to `.chat-demo-summary` (a `::after` chevron flipping on `[open]`, or restore `display: list-item` and style with `::marker`).

**Retest History:** 2026-12-07 @ `d639641` - fixed with an explicit `::after` chevron (verified painted 8x8, flipped via `scaleY(-1) rotate(45deg)` on `[open]`).
2026-12-07 @ `6de36dc` - **Closed as superseded:** approved REQ-132 v1.6 removes the collapsible control entirely, so the collapsed transcript (and its indicator) no longer exists; the thread is permanently visible under a persistent demo label (TC-272).

---

### BUG-011: Chat attachment chip remove button is 32x32px (below the 44px target)

| Field            | Value                                     |
| ---------------- | ----------------------------------------- |
| Related Task     | TASK-036                                  |
| Requirement / AC | REQ-073 (touch targets >= 44px) / REQ-133 |
| Severity         | Medium                                    |
| Priority         | P3                                        |
| Status           | **Closed**                                |
| Branch / Commit  | feature/TASK-036-chat-demo @ `e2f248e`    |
| Found            | 2026-12-07                                |

**Description:** The chip's remove control (`.chat-attach-clear`, aria-label "Remove selected file") measured 32x32px, under the project-wide 44px touch-target rule, while every other chat control met it.

**Steps to Reproduce:** 375px viewport, open the chat, choose any file, measure the remove button (or tap it repeatedly on a touch device).

**Expected:** >= 44x44px target per REQ-073.

**Actual:** 32x32px (2rem box, no hit-area expansion).

**Evidence:** At 375px the pre-fix measurements were `#chat-launcher` 52x52, `.chat-close` 44x44, `.chat-action` 335x45, `.chat-attach-btn` 126x44 and `.chat-attach-clear` **32x32**; CSS `.chat-attach-clear { height: 2rem; width: 2rem; }`.

**Impact:** Harder to hit on touch; inconsistent with REQ-131/REQ-073 sizing used everywhere else. Keyboard activation and the focus ring worked correctly.

**Suggested Resolution:** Raise the box to `min-height/min-width: 2.75rem`, keeping the chip height stable.

**Retest History:** 2026-12-07 @ `d639641` - raised to 44x44; measured 44x44 at 320/375/768/1440.
2026-12-07 @ `6de36dc` - still **44x44** after the control moved into the composer bar (TC-291); **Closed**.

---

### BUG-012: Uncommitted formatting change on `assets/js/main.js` (tested code differs from the branch tip)

| Field            | Value                                                     |
| ---------------- | --------------------------------------------------------- |
| Related Task     | TASK-041 (M9)                                             |
| Requirement / AC | Process / Definition of Done (tested commit = branch tip) |
| Severity         | Low                                                       |
| Priority         | P4                                                        |
| Status           | Open                                                      |
| Branch / Commit  | feature/TASK-037-messenger-panel @ `6de36dc`              |
| Found            | 2026-12-07                                                |

**Description:** The working tree contains an uncommitted, formatting-only change to `assets/js/main.js` (two statements re-wrapped by the formatter) on top of `6de36dc`, so the verified files are not identical to the branch tip.

**Steps to Reproduce:** `git status --short` on `feature/TASK-037-messenger-panel`; `git diff -- assets/js/main.js`.

**Expected:** A clean working tree at the tested commit (housekeeping precedent: TASK-023/024/025/027/028, BUG-003).

**Actual:** `M assets/js/main.js` - the `renderChatComposer()` guard split across two lines and the `send.setAttribute('aria-label', ...)` call re-wrapped.

**Evidence:** Diff is 6 insertions / 3 deletions, line breaks only; `node --check` exit 0 and every executed test in this round ran against this tree and passed.

**Impact:** Traceability only - a QA-passed branch should be reproducible from its own tip. Low risk because the delta is cosmetic.

**Suggested Resolution:** Commit the formatting as a housekeeping commit (e.g. `TASK-041: commit formatter pass`) before any merge, as done for BUG-003.

**Retest History:** - (Open, round 1)
