# Regression Report — TechWizi Static Business Portfolio

| Field       | Value      |
| ----------- | ---------- |
| Document ID | QA-REG-001 |
| Version     | 1.0        |

## Round 1 — TASK-001 (`feature/TASK-001-scaffold` @ `02830f7`), 2026-12-06

### Suites / Commands Run

| Check                | Command                                               | Result        |
| -------------------- | ----------------------------------------------------- | ------------- |
| JS syntax            | `node --check assets/js/main.js`                      | Pass (exit 0) |
| Config syntax        | `node --check tailwind.config.js`                     | Pass (exit 0) |
| Static review        | review `git diff --stat develop...HEAD` + file review | Completed     |
| Full automated suite | N/A — no automated test framework in project          | —             |

### Areas Covered

- Design tokens (`assets/css/main.css`), Tailwind theme (inline + `tailwind.config.js`), Google Fonts wiring, base typography, reduced-motion, focus styles, skip link, dependency/secret/trusted-source audit, HTML semantics, logo alt + dimensions.

### New Failures vs Previous Run

First run — none.

### Known Issues / Deferred

- Browser-rendering ACs (TC-011, TC-012, TC-013) — **Pass, Executed by user** on 2026-12-06 (user reported everything good).
- Observations OBS-001..OBS-004 (see `bug-reports.md`).

### Notes

Working tree has cosmetic-only reformatting not present in commit `02830f7`; verification reviewed the on-disk files (functionally identical).

## Round 2 — TASK-002 (`feature/TASK-002-header-footer` @ `259c59e`), 2026-12-06

### Suites / Commands Run

| Check                | Command                                           | Result    |
| -------------------- | ------------------------------------------------- | --------- |
| Lint/errors          | `get_errors` on index.html, main.css, partials/\* | No errors |
| Static review        | `git diff --stat develop...HEAD` + file review    | Completed |
| Full automated suite | N/A — no automated test framework                 | —         |

### Areas Covered

- Shared header (logo, 6-item nav, active state, CTA, hamburger structure), footer (quick links, 5 service links, contact `tel:`/`mailto:`, social links with `rel`, copyright), canonical partials parity, nav/footer CSS.

### New Failures vs Previous Run

None.

### Known Issues / Deferred

- TC-027 / TC-028 (render + responsive + active visual) pending user execution.
- Observations OBS-005..OBS-009 (see `bug-reports.md`).

### Notes

Working tree has cosmetic-only reformatting not in commit `259c59e`; verification reviewed the on-disk files (functionally identical).

## Round 3 — TASK-003 (`feature/TASK-003-navigation` @ `0a1fb97`), 2026-12-06

### Suites / Commands Run

| Check                | Command                                              | Result    |
| -------------------- | ---------------------------------------------------- | --------- |
| Lint/errors          | `get_errors` (index, main.css, main.js, partials/\*) | No errors |
| JS syntax            | `node --check assets/js/main.js`                     | Pass      |
| Static review        | `git diff --stat develop...HEAD` + file review       | Completed |
| Full automated suite | N/A — no automated test framework                    | —         |

### Areas Covered

- Desktop nav (dropdowns), mobile drawer (focus trap/ESC), bottom nav (5 links), nav/footer logo assets, drawer/dropdown CSS + JS.

### New Failures vs Previous Run

- **New:** BUG-001 (dropdown menus visible on load).

### Known Issues / Deferred

- BUG-001 open (High).
- TC-046/TC-047/TC-048 (browser behavior) pending user execution.
- Brand/logo naming + variant observations (see `qa-report.md`, TC-050).

### Retest (2026-12-06 @ `33034b2`)

- BUG-001 verified **fixed** — all 4 dropdown `<ul>` have `hidden`; menus collapsed on load. TC-046/TC-047/TC-048 — **Pass, Executed by user** (2026-12-06). No failures remain from Round 3.

### Re-verification (2026-12-06 @ `0b68035`, automated Chromium)

- All TASK-003 interaction ACs re-verified in a real browser: dropdown (label click / caret / ArrowDown / Esc), drawer (open, focus trap last→first, Esc + refocus), bottom nav (visible <lg / hidden ≥lg). **Pass**; no console errors; no new failures.

## Round 4 — TASK-004 (`feature/TASK-004-ui-components` @ `1789972`), 2026-12-06

### Suites / Commands Run

| Check                | Command                             | Result    |
| -------------------- | ----------------------------------- | --------- |
| Errors               | `get_errors` (main.css, index.html) | No errors |
| Computed styles      | Playwright (Chromium)               | Pass      |
| Full automated suite | N/A — no automated test framework   | —         |

### Areas Covered

- Button, card, form-control, alert, badge components + base typography; hero CTA using `.btn`.

### New Failures vs Previous Run

None.

### Known Issues / Deferred

- Body line-height computes 1.5 (Tailwind preflight) vs main.css 1.6 — comfortable; noted.
- Components to be consumed by M2+ content pages.

## Round 5 — M2 (TASK-005–008) `feature/M2-home-about` @ `a0031ae`, 2026-12-06

| Check          | Command                                       | Result    |
| -------------- | --------------------------------------------- | --------- |
| Errors         | `get_errors` (index, about, main.js)          | No errors |
| JS syntax      | `node --check assets/js/main.js`              | Pass      |
| Browser checks | Playwright both pages @ 320/375/768/1024/1440 | Pass      |

### New Failures vs Previous Run

None.

### Notes

- No horizontal scroll 320–1440 (both pages); footer identical across pages; single h1 each; stats counters present.
- Observations: placeholder images, detail links (later tasks), brand confirmation (TASK-026).

## Round 6 - M8 enhancements (TASK-030 to TASK-034) @ `0ce64d0`, 2026-12-07

Stack: `feature/TASK-030-mobile-header` -> `TASK-031` -> `TASK-032` -> `TASK-033` -> `feature/TASK-034-chat-content`. Static site, Chromium via Playwright, no test framework.

### Suites / Commands Run

| Suite                              | Command / method                                                                                       | Result                                       |
| ---------------------------------- | ------------------------------------------------------------------------------------------------------ | -------------------------------------------- |
| Header / nav / launcher invariants | Playwright: 17 pages x 320/375/768/1024/1440/1920                                                      | 102 checks, 0 failures                       |
| Bottom-sheet matrix                | Playwright: Services, Projects, More x 320/375/768                                                     | 9/9 pass (title, rows, focus-in, 0 overflow) |
| Chat widget                        | Playwright: open, content, actions, storage, ESC, coordination                                         | Pass                                         |
| Active-state mapping               | Playwright: 17 pages, `aria-current` audit                                                             | Pass, exactly 1 per page                     |
| Link safety                        | Playwright: all `a[target="_blank"]` on 17 pages                                                       | 0 missing `noopener noreferrer`              |
| HTML integrity                     | Duplicate `id` audit                                                                                   | 0 duplicates                                 |
| Interaction regression             | Playwright: project filter, testimonial carousel, enquiry validation, desktop dropdowns, stat counters | Pass                                         |
| Contrast                           | Playwright computed colours of new UI                                                                  | All AA                                       |
| Build integrity                    | `node --check assets/js/main.js`; cache-bust audit                                                     | exit 0; v=15 everywhere, 0 stale             |
| Console                            | Playwright console capture on 17 pages                                                                 | 0 errors                                     |

### Areas Covered

- Mobile/tablet header: centred logo, `tel:` call action, absence of hamburger/drawer.
- Bottom navigation: 5-item model, three bottom-sheet submenus, active-state mapping, focus trap, ESC, reduced motion, resize.
- Chat widget (MOD-011): launcher, panel shell, scripted content, routing actions, disclosure, no storage, single-overlay coordination.
- Cross-cutting: responsive overflow, contrast, focus visibility, external-link safety, duplicate IDs, cache-busting, JS syntax.
- Regression of previously delivered features: M1 navigation, M4 filtering, M5 carousel + form validation, M6 counters/reduced motion.

### New Failures vs Previous Run

None. No previously passing check regressed.

### Known Issues / Deferred

- BUG-008 (Low): sheet panel overlaps the bottom-nav top border by 1px.
- BUG-009 (Low): "More" bottom-nav item links to `about.html` when JS is unavailable.
- OBS-M8-01: Projects sheet rows inherit placeholder targets (`projects.html`) - D-02 / TASK-022.
- OBS-M8-02: placeholder contact values in the chat - OQ-05 / TASK-022.
- OBS-M8-03 / OBS-M8-04: safe-area insets and on-screen-keyboard behaviour require a real-device pass (TASK-021).
- OBS-M8-07: `docs/system-architecture.md` + ADRs (ARC-01) outstanding.

### Notes

- The M8 change is net-negative in size (-1,562 lines): removing the duplicated drawer from 17 pages more than offset the new overlay code.
- All new overlays are built at runtime, so the 17 page fragments stayed unchanged and no markup was duplicated.

---

## Round 7 - TASK-035 / TASK-036 (M8 polish)

| Field       | Value                                                             |
| ----------- | ----------------------------------------------------------------- |
| Milestone   | M8 (polish batch)                                                 |
| Branch      | `feature/TASK-036-chat-demo` @ `e2f248e` (incl. `dc48d2a`)        |
| Baseline    | `develop` @ `8195b27` (M8 round-1 merge)                          |
| Date        | 2026-12-07                                                        |
| Environment | Chromium (Playwright), `file://` local pages, 320/375/768/1440 px |

### Suites and commands

| Suite                                 | Scope                                                          | Result                       |
| ------------------------------------- | -------------------------------------------------------------- | ---------------------------- |
| `node --check assets/js/main.js`      | Syntax                                                         | exit 0                       |
| Navigation regression sweep           | 17 pages @ 375px: trigger attributes, chevrons, `aria-current` | Pass                         |
| Sheet matrix (Services/Projects/More) | Open, rows, scroll lock, ESC, focus return, `aria-expanded`    | Pass                         |
| Chat sweep                            | 17 pages: 10 demo messages, picker, note, panel overflow       | Pass                         |
| Layout sweep                          | 320/375/768/1440: horizontal overflow, console errors          | Pass                         |
| Picker behaviour                      | Select, long name, unsupported type, clear, close/reopen       | Pass (BUG-011, BUG-010 open) |
| No-JS context                         | Launcher/widget/demo/picker absent, content usable             | Pass                         |
| Cache-bust audit                      | `?v=17` on 34 refs                                             | Pass                         |

### Areas covered

Bottom navigation and bottom sheets (all three menus), chat overlay (greeting, quick actions, demo transcript, file picker), header/footer fragments, 17 pages, four viewports, keyboard-only operation and a JS-disabled context.

### New failures vs previous run

- **TC-260** (touch-target audit) - new Fail: `.chat-attach-clear` 32x32px -> BUG-011 (Medium).
- **TC-264** (summary affordance) - new Fail: no disclosure marker -> BUG-010 (Low).
- No regression in any previously passing M1-M6/M8 check: sheets, dropdowns, filter, carousel, counters, enquiry validation and contrast results are unchanged.

### Known issues / deferred

- BUG-008 (Low): sheet panel overlaps the bottom-nav top border by 1px - still open, unchanged.
- BUG-009 (Low): "More" bottom-nav item links to `about.html` when JS is unavailable - still open, unchanged.
- BUG-010 (Low), BUG-011 (Medium): new, in this round.
- OBS-M8-01 to OBS-M8-09 remain as recorded in the M8 round-1 report; OBS-M8-03/04 still need a real-device pass in TASK-021.

### Notes

- Chevron removal is CSS-only (one deleted rule block), so the QA-passed M8 sheet geometry, layering and focus behaviour are unchanged.
- The chat demo and picker add no network traffic, no storage writes and no third-party script - the static-phase guarantees still hold.

---

## Round 8 - TASK-035/036 retest + M9 messenger panel

| Field       | Value                                                        |
| ----------- | ------------------------------------------------------------ |
| Scope       | TASK-035, TASK-036 (retest) and TASK-037 to TASK-041 (M9)    |
| Branch      | `feature/TASK-037-messenger-panel` @ `6de36dc`               |
| Baseline    | `develop` @ `8195b27` (M8 round-1 merge)                     |
| Date        | 2026-12-07                                                   |
| Environment | Chromium (Playwright), `file://`, 320/375/768/1440; Node v22 |

### Suites and commands

| Suite                                 | Scope                                                                           | Result              |
| ------------------------------------- | ------------------------------------------------------------------------------- | ------------------- |
| `node --check assets/js/main.js`      | Syntax                                                                          | exit 0              |
| Navigation regression sweep           | 17 pages: trigger attributes, chevrons `none`, `aria-current`                   | Pass                |
| Sheet matrix (Services/Projects/More) | Open, rows 6/6/2, scroll lock, ESC, focus return                                | Pass                |
| Chat sweep                            | 17 pages: 10 bubbles, 5 team, label, strip, disabled composer, thread at bottom | Pass                |
| Layout sweep                          | 320/375/768/1440: panel geometry, overflow, note/bar visibility                 | Pass                |
| Picker cycle                          | Select, unsupported type, clear, close/reopen, reset                            | Pass                |
| Composer negative test                | Typing + Enter: no bubble, no storage, no delivery claim                        | Pass                |
| Contrast audit                        | 13 panel pairs                                                                  | Pass (all >= 4.5:1) |
| Reduced motion                        | No panel animation, instant scroll                                              | Pass                |
| No-JS context                         | No launcher/widget/thread/composer; page usable                                 | Pass                |
| Overlay interplay                     | Sheet → chat handover, single overlay                                           | Pass                |
| Structure audit                       | 1 dialog / 1 live region / 1 file input / 0 duplicate ids                       | Pass                |
| Cache-bust audit                      | `?v=19` on 34 refs, 0 stale                                                     | Pass                |

### Areas covered

Bottom navigation and bottom sheets (unchanged surface, re-verified), chat overlay header, demo thread, contact strip, composer, attach control, 17 pages, four viewports, keyboard-only operation, reduced motion and a JS-disabled context.

### New failures vs previous run

- **None.** TC-260 (touch targets) and TC-264 (summary affordance) from round 7 now pass/are moot: the remove control measures 44x44 and the collapsible summary no longer exists (REQ-132 v1.6).
- BUG-010 closed as superseded, BUG-011 closed as fixed. One new Low defect: BUG-012 (uncommitted formatting, traceability only).

### Known issues / deferred

- BUG-008 (Low): sheet panel overlaps the bottom-nav top border by 1px - unchanged, still open.
- BUG-009 (Low): "More" bottom-nav item links to `about.html` when JS is unavailable - unchanged, still open.
- BUG-012 (Low): uncommitted formatting on `assets/js/main.js` - new.
- OBS-M8-03/04 (safe area, on-screen keyboard) and EC-32 remain device-only checks for TASK-021.
- OBS-M9-01 and OBS-M9-03 are polish notes for a later pass.

### Notes

- The M9 rework is net-negative in CSS (the collapsed-demo, notice, quick-action and hours rules were deleted) and adds ~330 lines of JS for the thread, strip and composer.
- All chat markup is still built at runtime, so the 17 page fragments changed only for the `?v=19` cache-bust.
- Zero network requests and zero storage writes were observed even with a file selected and the panel reopened, so the static-phase guarantees (REQ-079/085/103/106/133) remain intact.
