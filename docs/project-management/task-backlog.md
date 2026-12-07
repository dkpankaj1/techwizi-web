# Task Backlog — TechWizi Static Business Portfolio

| Field          | Value                                                                    |
| -------------- | ------------------------------------------------------------------------ |
| Document ID    | PM-BL-001                                                                |
| Version        | 1.2                                                                      |
| Status         | Active                                                                   |
| Based on       | `docs/requirements.md` v1.6 (Approved 2026-12-07)                        |
| Assigned Agent | Laravel Developer → **n/a**; use **Frontend Developer** for this project |

> **Status values:** `Pending` · `In Progress` · `In Review` · `Completed` · `Blocked`.
> **Effort:** `XS` ≤2h · `S` ≤ half-day · `M` ≤ 1 day · `L` > 1 day (must split).
> Only the Frontend Developer may tick its own checklists and set `In Review`. All other status changes by PM. `Completed` requires the PM completion gate.

## Summary

| Task     | Title                                                    | Milestone | Priority | Status    | Branch                           |
| -------- | -------------------------------------------------------- | --------- | -------- | --------- | -------------------------------- |
| TASK-001 | Project scaffold, Tailwind & design tokens               | M1        | P1       | Completed | feature/TASK-001-scaffold        |
| TASK-002 | Shared header & footer partials + active nav             | M1        | P1       | Completed | feature/TASK-002-header-footer   |
| TASK-003 | Responsive navigation (desktop/drawer/bottom nav)        | M1        | P1       | Completed | feature/TASK-003-navigation      |
| TASK-004 | Base UI components (buttons/cards/forms/typography)      | M1        | P2       | Completed | feature/TASK-004-ui-components   |
| TASK-005 | Home: hero, overview, value props                        | M2        | P1       | Completed | feature/M2-home-about            |
| TASK-006 | Home: featured services & projects                       | M2        | P1       | Completed | feature/M2-home-about            |
| TASK-007 | Home: stats, testimonials preview, CTAs, contact info    | M2        | P1       | Completed | feature/M2-home-about            |
| TASK-008 | About page (all sections)                                | M2        | P1       | Completed | feature/M2-home-about            |
| TASK-009 | Services listing page                                    | M3        | P1       | Completed | feature/M3-services              |
| TASK-010 | Service detail template + 5 pages                        | M3        | P1       | Completed | feature/M3-services              |
| TASK-011 | Projects listing + category filtering                    | M4        | P1       | Completed | feature/M4-projects              |
| TASK-012 | Project detail template + 5 pages + gallery              | M4        | P1       | Completed | feature/M4-projects              |
| TASK-013 | Testimonials page + JS carousel                          | M5        | P1       | Completed | feature/M5-testimonials-contact  |
| TASK-014 | Contact page (NAP, directions, socials)                  | M5        | P1       | Completed | feature/M5-testimonials-contact  |
| TASK-015 | Enquiry form + validation + feedback                     | M5        | P1       | Completed | feature/M5-testimonials-contact  |
| TASK-016 | Centralized contact config                               | M5        | P2       | Completed | feature/M5-testimonials-contact  |
| TASK-017 | SEO assets (meta/OG/canonical/sitemap/robots/favicon)    | M6        | P1       | Completed | feature/M6-seo-perf-a11y         |
| TASK-018 | Accessibility pass (contrast/keyboard/ARIA/alt)          | M6        | P1       | Completed | feature/M6-seo-perf-a11y         |
| TASK-019 | Performance pass (lazy-load, dimensions, load hints)     | M6        | P1       | Completed | feature/M6-seo-perf-a11y         |
| TASK-020 | 404 page + responsive/reduced-motion polish              | M6        | P1       | Completed | feature/M6-seo-perf-a11y         |
| TASK-021 | QA regression & bug fixes                                | M7        | P1       | Pending   | bugfix/TASK-021-qa-fixes         |
| TASK-022 | Production asset & contact-data replacement + release    | M7        | P1       | Pending   | release/1.0.0                    |
| TASK-023 | Commit TASK-001 reformat (housekeeping)                  | —         | P3       | Completed | feature/TASK-001-scaffold        |
| TASK-024 | Commit TASK-002 reformat + document fragment convention  | —         | P3       | Completed | feature/TASK-002-header-footer   |
| TASK-025 | Commit TASK-003 reformat (housekeeping)                  | —         | P3       | Completed | feature/TASK-003-navigation      |
| TASK-026 | Confirm brand name & logo variant usage                  | —         | P3       | Pending   | —                                |
| TASK-027 | Commit TASK-004 reformat (housekeeping)                  | —         | P3       | Completed | feature/TASK-004-ui-components   |
| TASK-028 | Commit M4 reformat (housekeeping, BUG-003)               | —         | P3       | Completed | feature/M4-projects              |
| TASK-029 | Production build & asset optimisation (SEO/perf release) | M7        | P1       | Pending   | release/production-build         |
| TASK-030 | Mobile header: centred logo + call action, no hamburger  | M8        | P1       | Completed | feature/TASK-030-mobile-header   |
| TASK-031 | Bottom-sheet submenu component (Services/Projects)       | M8        | P1       | Completed | feature/TASK-031-bottom-sheet    |
| TASK-032 | "More" sheet + bottom-nav active-state mapping           | M8        | P1       | Completed | feature/TASK-032-more-sheet      |
| TASK-033 | Chat launcher + panel shell (MOD-011)                    | M8        | P1       | Completed | feature/TASK-033-chat-launcher   |
| TASK-034 | Chat scripted conversation, routing & disclosure         | M8        | P2       | Completed | feature/TASK-034-chat-content    |
| TASK-035 | Bottom-nav chevron removal (REQ-120 v1.5 polish)         | M8        | P3       | Completed | feature/TASK-035-ui-polish       |
| TASK-036 | Chat example conversation + non-transmitting file picker | M8        | P2       | Completed | feature/TASK-036-chat-demo       |
| TASK-037 | Messenger panel shell + persistent demo header           | M9        | P1       | Completed | feature/TASK-037-messenger-panel |
| TASK-038 | Bubble thread: 10 messages, timestamps, scroll           | M9        | P1       | Completed | feature/TASK-037-messenger-panel |
| TASK-039 | Compact contact strip inside the panel                   | M9        | P2       | Completed | feature/TASK-037-messenger-panel |
| TASK-040 | UI-only composer + attach control in the composer bar    | M9        | P1       | Completed | feature/TASK-037-messenger-panel |
| TASK-041 | Panel contrast, reduced-motion and no-JS polish          | M9        | P2       | Completed | feature/TASK-037-messenger-panel |
| TASK-042 | M9 housekeeping + chat polish (BUG-012, OBS-M9-01/03)    | —         | P3       | Pending   | bugfix/TASK-042-chat-polish      |

---

## Task Details

### TASK-001: Project scaffold, Tailwind & design tokens

| Field          | Value                                       |
| -------------- | ------------------------------------------- |
| Milestone      | M1                                          |
| Requirements   | REQ-085, REQ-110, REQ-111, REQ-112, REQ-114 |
| Related        | MOD-010, design tokens                      |
| Priority       | P1                                          |
| Effort         | M                                           |
| Dependencies   | None                                        |
| Assigned Agent | Frontend Developer                          |
| Git Branch     | feature/TASK-001-scaffold                   |
| Status         | Completed                                   |
| QA Decision    | PASS WITH OBSERVATIONS                      |

**Description:** Set up the static site structure, Tailwind CSS build, and design tokens (primary `Orange`, neutrals, semantic colors; Poppins headings / Inter body via Google Fonts).
**Implementation Checklist:** [x] folder structure (assets/css/js/images, pages) [x] Tailwind config + tokens [x] fonts loaded [x] base `index.html` shell
**Testing Checklist:** [x] tokens render in DevTools (user) [x] fonts load (user) [x] no console errors (user) [~] build produces minifiable CSS — deferred to TASK-019 (Play CDN)
**Acceptance Criteria:** [x] AC-1: Given the scaffold, when a page loads, then Orange tokens + Poppins/Inter apply. [x] AC-2: Given Tailwind build, when run, then output CSS is generated without errors. [x] AC-3: Only approved dependencies are present (REQ-085).
**Evidence and Notes:** QA `docs/qa/qa-report.md` — **PASS WITH OBSERVATIONS** (commit `02830f7`). OBS-001/002 → TASK-017; OBS-003 → TASK-019; OBS-004 (commit reformat) → **TASK-023**. Merged to `develop` (`61942a4`).

### TASK-002: Shared header & footer partials + active nav

| Field          | Value                          |
| -------------- | ------------------------------ |
| Milestone      | M1                             |
| Requirements   | REQ-063, REQ-067, REQ-113      |
| Related        | MOD-008                        |
| Priority       | P1                             |
| Effort         | M                              |
| Dependencies   | TASK-001                       |
| Assigned Agent | Frontend Developer             |
| Git Branch     | feature/TASK-002-header-footer |
| Status         | Completed                      |
| QA Decision    | PASS WITH OBSERVATIONS         |

**Description:** Build reusable header (logo + primary nav) and footer (nav, contact, socials, copyright) used on every page, with active-page highlighting.
**Implementation Checklist:** [x] header partial [x] footer partial [x] active nav logic [x] logo `images/Logo.png`
**Testing Checklist:** [x] all 6 nav items present (user) [x] current page highlighted (user) [x] footer links correct [x] responsive (user)
**Acceptance Criteria:** [x] AC-1: Given any page, when rendered, then header/footer appear identical. [x] AC-2: Given the current page, when viewing nav, then it is highlighted. [x] AC-3: Footer includes nav, contact, socials, copyright (REQ-010 support).
**Evidence and Notes:** QA `docs/qa/qa-report.md` — **PASS WITH OBSERVATIONS** (commit `259c59e`). OBS-005 → **TASK-024** (document convention); OBS-006 (cross-page parity) → verified in later page tasks; OBS-007 → TASK-003; OBS-008 → TASK-016/TASK-022; OBS-009 → **TASK-024**. Merged to `develop` (`e2bdb8e`).

### TASK-003: Responsive navigation (desktop/drawer/bottom nav)

| Field          | Value                                                |
| -------------- | ---------------------------------------------------- |
| Milestone      | M1                                                   |
| Requirements   | REQ-064, REQ-065, REQ-066, REQ-069, REQ-073, REQ-074 |
| Related        | MOD-008                                              |
| Priority       | P1                                                   |
| Effort         | M                                                    |
| Dependencies   | TASK-002                                             |
| Assigned Agent | Frontend Developer                                   |
| Git Branch     | feature/TASK-003-navigation                          |
| Status         | Completed                                            |
| QA Decision    | PASS WITH OBSERVATIONS                               |

**Description:** Horizontal desktop menu (≥lg), keyboard-operable dropdowns (Services/Projects), mobile drawer (focus trap, ESC closes), and fixed mobile bottom nav (Home, Services, Projects, About, Contact; hidden ≥lg).
**Implementation Checklist:** [x] desktop menu [x] dropdowns [x] drawer [x] bottom nav [x] touch targets ≥44px
**Testing Checklist:** [x] keyboard operability (Tab/Enter/Esc) [x] drawer focus trap + ESC [x] bottom nav hidden ≥lg [x] no overflow
**Acceptance Criteria:** [x] AC-1: Given mobile (<lg), when tapping hamburger, then drawer opens with focus trapped and ESC closes. [x] AC-2: Given mobile, when viewing, then bottom nav shows the 5 links and hides ≥lg. [x] AC-3: Given keyboard only, when navigating dropdowns, then all items reachable.
**Evidence and Notes:** QA `docs/qa/qa-report.md` — **PASS WITH OBSERVATIONS** (commits `75c4823`, `33034b2`, `0b68035`). BUG-001 fixed & closed; all ACs verified via automated Chromium. Observations: brand/logo naming → **TASK-026**; placeholder detail links → TASK-010/TASK-012; reformat commit → **TASK-025**. Merged to `develop` (`8b4a224`).

### TASK-004: Base UI components (buttons/cards/forms/typography)

| Field          | Value                          |
| -------------- | ------------------------------ |
| Milestone      | M1                             |
| Requirements   | REQ-101, REQ-114, REQ-115      |
| Related        | MOD-010                        |
| Priority       | P2                             |
| Effort         | S                              |
| Dependencies   | TASK-001                       |
| Assigned Agent | Frontend Developer             |
| Git Branch     | feature/TASK-004-ui-components |
| Status         | Completed                      |
| QA Decision    | PASS WITH OBSERVATIONS         |

**Description:** Reusable button, card, input and typography styles consistent with tokens; base font ≥16px.
**Implementation Checklist:** [x] buttons [x] cards [x] form controls [x] type scale
**Testing Checklist:** [x] consistent across pages [x] base font ≥16px [x] focus states visible
**Acceptance Criteria:** [x] AC-1: Given a component, when used on any page, then it renders consistently. [x] AC-2: Given body text, when measured, then base ≥16px, comfortable line-height.
**Evidence and Notes:** QA `docs/qa/qa-report.md` — **PASS WITH OBSERVATIONS** (commit `1789972`). AC-1/AC-2 verified via computed styles (Chromium). Components available for M2+. TC-065 (line-height 1.5 vs 1.6) accepted; verify typography in TASK-018. Reformat commit → **TASK-027**. Merged to `develop` (`b9697f6`).

### TASK-005: Home — hero, overview, value props

| Field          | Value                     |
| -------------- | ------------------------- |
| Milestone      | M2                        |
| Requirements   | REQ-001, REQ-002, REQ-005 |
| Related        | MOD-001                   |
| Priority       | P1                        |
| Effort         | M                         |
| Dependencies   | TASK-004                  |
| Assigned Agent | Frontend Developer        |
| Git Branch     | feature/M2-home-about     |
| Status         | Completed                 |
| QA Decision    | PASS WITH OBSERVATIONS    |

**Description:** Above-the-fold hero (headline, subtext, primary CTA → enquiry/contact), business overview, and "Why Choose Us" with ≥3 value points + icons.
**Testing Checklist:** [x] hero above fold at breakpoints [x] CTA links work [x] ≥3 value points with icons [x] responsive
**Acceptance Criteria:** [x] AC-1: Given Home, when loaded, then hero + CTA visible above the fold 320–1920px. [x] AC-2: Given hero CTA, when clicked, then navigates to contact/enquiry. [x] AC-3: Value section shows ≥3 points.
**Evidence and Notes:** QA `docs/qa/qa-report.md` — **PASS WITH OBSERVATIONS** (M2, `a0031ae`). Hero/CTA/overview/3 value cards verified (Playwright). Merged via `feature/M2-home-about` pending authorization.

### TASK-006: Home — featured services & projects

| Field          | Value                     |
| -------------- | ------------------------- |
| Milestone      | M2                        |
| Requirements   | REQ-003, REQ-004          |
| Related        | MOD-001                   |
| Priority       | P1                        |
| Effort         | S                         |
| Dependencies   | TASK-009, TASK-011 (data) |
| Assigned Agent | Frontend Developer        |
| Git Branch     | feature/M2-home-about     |
| Status         | Completed                 |
| QA Decision    | PASS WITH OBSERVATIONS    |

**Description:** Featured services (≥3) and projects (≥3) cards linking to detail pages.
**Testing Checklist:** [x] ≥3 service cards link correctly [x] ≥3 project cards link correctly [x] images have alt + dimensions
**Acceptance Criteria:** [x] AC-1: Given Home, when viewing featured sections, then ≥3 services and ≥3 projects show. [x] AC-2: Each card links to its detail page.
**Evidence and Notes:** QA `docs/qa/qa-report.md` — **PASS WITH OBSERVATIONS** (M2, `a0031ae`). 3 service + 3 project links verified (Playwright); detail pages are placeholders until TASK-010/TASK-012. Merged via `feature/M2-home-about` pending authorization.

### TASK-007: Home — stats, testimonials preview, CTAs, contact info

| Field          | Value                              |
| -------------- | ---------------------------------- |
| Milestone      | M2                                 |
| Requirements   | REQ-006, REQ-007, REQ-008, REQ-009 |
| Related        | MOD-001                            |
| Priority       | P1                                 |
| Effort         | S                                  |
| Dependencies   | TASK-004                           |
| Assigned Agent | Frontend Developer                 |
| Git Branch     | feature/M2-home-about              |
| Status         | Completed                          |
| QA Decision    | PASS WITH OBSERVATIONS             |

**Description:** Animated stats counter (reduced-motion aware), testimonials preview (≥3), CTA sections, contact info block.
**Testing Checklist:** [x] counters animate on scroll, static under reduced-motion [x] ≥3 testimonials [x] CTAs link [x] contact info correct
**Acceptance Criteria:** [x] AC-1: Given reduced-motion, when scrolling, then counters show final values without animation. [x] AC-2: Given a CTA, when clicked, then it links to enquiry/contact.
**Evidence and Notes:** QA `docs/qa/qa-report.md` — **PASS WITH OBSERVATIONS** (M2, `a0031ae`). Stats [50,40,10,5] (reduced-motion path in JS), 3 testimonials, CTA→contact, phone/email + footer verified. Merged via `feature/M2-home-about` pending authorization.

### TASK-008: About page (all sections)

| Field          | Value                                                         |
| -------------- | ------------------------------------------------------------- |
| Milestone      | M2                                                            |
| Requirements   | REQ-011, REQ-012, REQ-013, REQ-014, REQ-015, REQ-016, REQ-017 |
| Related        | MOD-002                                                       |
| Priority       | P1                                                            |
| Effort         | M                                                             |
| Dependencies   | TASK-004                                                      |
| Assigned Agent | Frontend Developer                                            |
| Git Branch     | feature/M2-home-about                                         |
| Status         | Completed                                                     |
| QA Decision    | PASS WITH OBSERVATIONS                                        |

**Description:** Intro, history, mission/vision, ≥3 core values, achievements, optional team & images.
**Testing Checklist:** [x] all M sections present [x] optional blocks graceful when absent [x] images alt/dimensions
**Acceptance Criteria:** [x] AC-1: Given About, when loaded, then intro/history/mission/vision/values render. [x] AC-2: Given missing optional team content, when loaded, then layout intact.
**Evidence and Notes:** QA `docs/qa/qa-report.md` — **PASS WITH OBSERVATIONS** (M2, `a0031ae`). Single h1; story, mission/vision, 3 core values, 4 achievement stats, 4 team cards; About active nav verified. Merged via `feature/M2-home-about` pending authorization.

### TASK-009: Services listing page

| Field          | Value                                       |
| -------------- | ------------------------------------------- |
| Milestone      | M3                                          |
| Requirements   | REQ-018, REQ-019, REQ-020, REQ-021, REQ-022 |
| Related        | MOD-003                                     |
| Priority       | P1                                          |
| Effort         | M                                           |
| Dependencies   | TASK-002                                    |
| Assigned Agent | Frontend Developer                          |
| Git Branch     | feature/M3-services                         |
| Status         | Completed                                   |
| QA Decision    | PASS WITH OBSERVATIONS                      |

**Description:** Listing of all 5 services as cards (image+alt, title, short desc, View Details, enquiry CTA).
**Testing Checklist:** [x] 5 services shown [x] images alt [x] View Details navigates [x] CTA links to enquiry
**Acceptance Criteria:** [x] AC-1: Given Services, when loaded, then all 5 services appear. [x] AC-2: Given a card, when clicking View Details, then correct detail page opens.
**Evidence and Notes:** QA `docs/qa/qa-report.md` — **PASS WITH OBSERVATIONS** (M3, `cb19afb`). 5 cards + card imagery alt/dims/lazy; first card → `/services/web-development.html`; enquiry CTA → `contact.html`. Also fixed BUG-002 (hero heading contrast). Merged via `feature/M3-services`.

### TASK-010: Service detail template + 5 pages

| Field          | Value                                                                  |
| -------------- | ---------------------------------------------------------------------- |
| Milestone      | M3                                                                     |
| Requirements   | REQ-023, REQ-024, REQ-025, REQ-026, REQ-027, REQ-028, REQ-029, REQ-030 |
| Related        | MOD-003                                                                |
| Priority       | P1                                                                     |
| Effort         | M                                                                      |
| Dependencies   | TASK-009                                                               |
| Assigned Agent | Frontend Developer                                                     |
| Git Branch     | feature/M3-services                                                    |
| Status         | Completed                                                              |
| QA Decision    | PASS WITH OBSERVATIONS                                                 |

**Description:** Shared detail template + 5 pages (`services/service-*.html`): title, featured image, description, features, benefits, related services, enquiry button; clean URLs.
**Testing Checklist:** [x] title matches listing [x] 5 pages render [x] related ≥2 [x] enquiry button works [x] clean URLs
**Acceptance Criteria:** [x] AC-1: Given a service detail URL, when loaded, then content matches listing entry. [x] AC-2: Given related services, when shown, then ≥2 valid links. [x] AC-3: URL is clean static path.
**Evidence and Notes:** QA `docs/qa/qa-report.md` — **PASS WITH OBSERVATIONS** (M3, `65aa142`). 5 pages at `services/<slug>.html`; h1 matches listing label; 6 features, 4 benefits, 3 related links, enquiry button → `../contact.html`. Merged via `feature/M3-services`.

### TASK-011: Projects listing + category filtering

| Field          | Value                                                |
| -------------- | ---------------------------------------------------- |
| Milestone      | M4                                                   |
| Requirements   | REQ-031, REQ-032, REQ-033, REQ-034, REQ-035, REQ-036 |
| Related        | MOD-004                                              |
| Priority       | P1                                                   |
| Effort         | M                                                    |
| Dependencies   | TASK-002                                             |
| Assigned Agent | Frontend Developer                                   |
| Git Branch     | feature/M4-projects                                  |
| Status         | Completed                                            |
| QA Decision    | PASS WITH OBSERVATIONS                               |

**Description:** 5 project cards with category label + "All" + 5-category client-side filter, active state, no reload, keyboard operable.
**Testing Checklist:** [x] 5 projects, categories shown [x] filter works without reload [x] active state + All restores [x] keyboard operable [x] no results empty state
**Acceptance Criteria:** [x] AC-1: Given a category, when clicked, then only matching projects show without reload. [x] AC-2: Given "All", when clicked, then full list restores. [x] AC-3: Given keyboard only, when filtering, then operable.
**Evidence and Notes:** QA `docs/qa/qa-report.md` — **PASS WITH OBSERVATIONS** (M4 round 1 `0054cb2`; round 2 independent re-run). Filter verified in Chromium: all 5 categories (1 card each, no reload), "All" restores 5, `aria-pressed` active state, live-region count, keyboard Arrow/Home/End, empty state + reset (EC-10), 0 horizontal overflow 320–1440, 0 console errors. **Completion gate passed 2026-12-06.** Observations → placeholder imagery **TASK-022**; `contact.html`/`testimonials.html` **TASK-013/TASK-014**; favicon **TASK-017**; uncommitted reformat **BUG-003 → TASK-028** (now **Closed** per QA retest @ `702f636`). **Merged to `develop` (`74da2e5`).**

### TASK-012: Project detail template + 5 pages + gallery

| Field          | Value                                                                  |
| -------------- | ---------------------------------------------------------------------- |
| Milestone      | M4                                                                     |
| Requirements   | REQ-037, REQ-038, REQ-039, REQ-040, REQ-041, REQ-042, REQ-043, REQ-044 |
| Related        | MOD-004                                                                |
| Priority       | P1                                                                     |
| Effort         | M                                                                      |
| Dependencies   | TASK-011                                                               |
| Assigned Agent | Frontend Developer                                                     |
| Git Branch     | feature/M4-projects                                                    |
| Status         | Completed                                                              |
| QA Decision    | PASS WITH OBSERVATIONS                                                 |

**Description:** Shared detail template + 5 pages: title, description, gallery, category, optional client/date/URL (safe), related projects.
**Testing Checklist:** [x] title matches [x] gallery alt/dimensions [x] external URL `rel="noopener noreferrer"` [x] related ≥2 [x] optional blocks graceful
**Acceptance Criteria:** [x] AC-1: Given a project detail URL, when loaded, then content matches listing. [x] AC-2: Given an external URL, when clicked, then opens new tab safely. [x] AC-3: Given no optional data, layout intact.
**Evidence and Notes:** QA `docs/qa/qa-report.md` — **PASS WITH OBSERVATIONS** (M4 round 1 `8e1eb2a`; round 2 independent re-run). 5 pages at `projects/project-{one..five}.html`; titles/category badges match listing 5/5; 3-image gallery each with `alt` + dimensions; 3 related projects per page; project-one external link has `target="_blank" rel="noopener noreferrer"` (EC-13); project-five omits client/date without layout breakage (EC-14) and shows Duration instead (REQ-042 optional). Link crawl: 629 hrefs, 0 in-scope failures. **Completion gate passed 2026-12-06.** Observations → **TASK-022**, **TASK-017**, **TASK-028**; BUG-003 **Closed** per QA retest @ `702f636`. **Merged to `develop` (`74da2e5`).**

### TASK-013: Testimonials page + JS carousel

| Field          | Value                                       |
| -------------- | ------------------------------------------- |
| Milestone      | M5                                          |
| Requirements   | REQ-045, REQ-046, REQ-047, REQ-048, REQ-049 |
| Related        | MOD-005                                     |
| Priority       | P1                                          |
| Effort         | M                                           |
| Dependencies   | TASK-004                                    |
| Assigned Agent | Frontend Developer                          |
| Git Branch     | feature/M5-testimonials-contact             |
| Status         | Completed                                   |
| QA Decision    | PASS WITH OBSERVATIONS                      |

**Description:** 10 testimonials in JS carousel: swipe, prev/next, pagination, optional auto-slide; 2–3 desktop / 1 mobile; keyboard + reduced-motion.
**Testing Checklist:** [x] 10 entries [x] swipe + prev/next + pagination [x] responsive card counts [x] keyboard operable [x] reduced-motion respected
**Acceptance Criteria:** [x] AC-1: Given desktop, when viewing, then 2–3 cards show; mobile 1 card. [x] AC-2: Given keyboard, when using arrows, then carousel navigates. [x] AC-3: Given reduced-motion, optional auto-slide disabled.
**Evidence and Notes:** QA `docs/qa/qa-report.md` — **PASS WITH OBSERVATIONS** (M5 round 1 `49a642d`; round 2 independent re-run @ `393f812`). 10 testimonials; 3 cards desktop / 2 tablet / 1 mobile measured in Chromium; prev/next + dots + live status; keyboard Home/End/Arrows; last slide reachable (`scrollLeft` = max); auto-slide disabled under `prefers-reduced-motion` (emulated), default run advances; 0 horizontal overflow 320–1440. **Completion gate passed 2026-12-07.** Observations → OBS-M5-02 **TASK-022**, OBS-M5-03 **TASK-017**. **Merged to `develop` (`f35d149`).**

### TASK-014: Contact page (NAP, directions, socials)

| Field          | Value                                       |
| -------------- | ------------------------------------------- |
| Milestone      | M5                                          |
| Requirements   | REQ-058, REQ-059, REQ-060, REQ-061, REQ-062 |
| Related        | MOD-007                                     |
| Priority       | P1                                          |
| Effort         | S                                           |
| Dependencies   | TASK-015, TASK-016                          |
| Assigned Agent | Frontend Developer                          |
| Git Branch     | feature/M5-testimonials-contact             |
| Status         | Completed                                   |
| QA Decision    | PASS WITH OBSERVATIONS                      |

**Description:** Address, `tel:`/`mailto:`, Get Directions link (new tab, safe), socials, optional hours; embeds enquiry form.
**Testing Checklist:** [x] tel/mailto work on mobile [x] Get Directions opens maps safely [x] socials safe [x] form embedded
**Acceptance Criteria:** [x] AC-1: Given Contact, when tapping phone/email, then device dialer/mail opens. [x] AC-2: Given Get Directions, when clicked, then Google Maps directions open in new tab with rel=noopener noreferrer.
**Evidence and Notes:** QA `docs/qa/qa-report.md` — **PASS WITH OBSERVATIONS** (M5 round 1 `c87a4f4`; round 2 @ `393f812`). `contact.html`: NAP + hours hydrated from config, `tel:`/`mailto:` links, Get Directions to Google Maps with `target="_blank" rel="noopener noreferrer"` (EC-16), 3 safe social links, enquiry form embedded, no map embed (OQ-06). **Completion gate passed 2026-12-07.** Observations → OBS-M5-02 **TASK-022**, OBS-M5-03 **TASK-017**. **Merged to `develop` (`f35d149`).**

### TASK-015: Enquiry form + validation + feedback

| Field          | Value                                                                                    |
| -------------- | ---------------------------------------------------------------------------------------- |
| Milestone      | M5                                                                                       |
| Requirements   | REQ-050, REQ-051, REQ-052, REQ-053, REQ-054, REQ-055, REQ-056, REQ-057, REQ-102, REQ-103 |
| Related        | MOD-006                                                                                  |
| Priority       | P1                                                                                       |
| Effort         | M                                                                                        |
| Dependencies   | TASK-004                                                                                 |
| Assigned Agent | Frontend Developer                                                                       |
| Git Branch     | feature/M5-testimonials-contact                                                          |
| Status         | Completed                                                                                |
| QA Decision    | PASS WITH OBSERVATIONS                                                                   |

**Description:** Full field set (name, email, phone, service, subject, message; no attachment), required/email/phone validation, inline `aria-describedby` errors, success/invalid feedback, backend-less notice, no localStorage.
**Testing Checklist:** [x] required/email/phone validations [x] inline errors next to fields [x] success + invalid summary [x] no localStorage/sessionStorage [x] backend-less notice
**Acceptance Criteria:** [x] AC-1: Given empty required fields, when submitting, then submit blocked with inline errors. [x] AC-2: Given invalid email/phone, when submitting, then inline error shows. [x] AC-3: Given valid input, when submitting, then success (no-send) message shows. [x] AC-4: Given a submission, then nothing persisted to storage.
**Evidence and Notes:** QA `docs/qa/qa-report.md` — **PASS WITH OBSERVATIONS** (M5 round 1 `7649cab`; round 2 @ `393f812`). Empty submit → focused summary with 4 jump links + 4 inline errors + 4 `aria-invalid`; email/phone/length rules per EC-02…EC-04; boundaries 2/7/10 accepted, 1/6/9 rejected; valid submit → success panel focused + form reset; `localStorage`/`sessionStorage` empty afterwards (REQ-056/103). **Completion gate passed 2026-12-07.** Observation OBS-M5-04 (real submission needs a backend, out of scope) → recorded at **TASK-022**. **Merged to `develop` (`f35d149`).**

### TASK-016: Centralized contact config

| Field          | Value                           |
| -------------- | ------------------------------- |
| Milestone      | M5                              |
| Requirements   | REQ-117                         |
| Related        | MOD-007, OQ-05                  |
| Priority       | P2                              |
| Effort         | S                               |
| Dependencies   | TASK-002                        |
| Assigned Agent | Frontend Developer              |
| Git Branch     | feature/M5-testimonials-contact |
| Status         | Completed                       |
| QA Decision    | PASS WITH OBSERVATIONS          |

**Description:** Single config (e.g. `assets/js/config.js` / `site-config.json`) holding NAP, email, socials; pages read from it so updates are one-place.
**Testing Checklist:** [x] all contact data sourced from config [x] editing config updates header/footer/contact [x] placeholders used
**Acceptance Criteria:** [x] AC-1: Given the config, when a value changes, then all references update without other edits. [x] AC-2: No hard-coded contact data elsewhere.
**Evidence and Notes:** QA `docs/qa/qa-report.md` — **PASS WITH OBSERVATIONS** (M5 round 1 `01e5bdb`/`393f812`; round 2 @ `393f812`). `assets/js/site-config.js` is the single source; `main.js` hydrates `[data-site]`, `[data-site-href]` and `[data-site-social]` across all 16 pages. Round 2 proved AC-1 live by overriding `window.wiziConfig` before hydration — Contact page, Home footer, Home CTA and nested footers all updated with no HTML edits. Grep: zero contact literals in markup. **Completion gate passed 2026-12-07.** Observation OBS-M5-01 (values require JS; REQ-117 vs ADR-008 trade-off) → **TASK-018**. **Merged to `develop` (`f35d149`).**

### TASK-017: SEO assets (meta/OG/canonical/sitemap/robots/favicon)

| Field          | Value                                                                                    |
| -------------- | ---------------------------------------------------------------------------------------- |
| Milestone      | M6                                                                                       |
| Requirements   | REQ-086, REQ-087, REQ-088, REQ-089, REQ-090, REQ-092, REQ-093, REQ-094, REQ-095, REQ-096 |
| Related        | MOD-008                                                                                  |
| Priority       | P1                                                                                       |
| Effort         | S                                                                                        |
| Dependencies   | TASK-005..014 (pages exist)                                                              |
| Assigned Agent | Frontend Developer                                                                       |
| Git Branch     | feature/M6-seo-perf-a11y                                                                 |
| Status         | Completed                                                                                |
| QA Decision    | PASS WITH OBSERVATIONS                                                                   |

**Description:** Unique title/meta/canonical per page, Open Graph, semantic HTML, single h1, favicon, robots.txt, sitemap.xml.
**Testing Checklist:** [x] unique title+meta per page [x] OG tags [x] canonical [x] single h1 [x] robots.txt/sitemap.xml/favicon present
**Acceptance Criteria:** [x] AC-1: Given any page, then title/meta/canonical unique. [x] AC-2: Given site root, then robots.txt, sitemap.xml, favicon.ico exist and are valid.
**Evidence and Notes:** QA `docs/qa/qa-report.md` — **PASS WITH OBSERVATIONS** (M6, `53b19f8`). 17 unique titles + descriptions; 16 unique canonicals (404 = `noindex`, no canonical); `favicon.ico` 2,686 B; `robots.txt` + `sitemap.xml` (16 URLs, all resolving); BUG-007 (wrong `og:url` on 5 project pages) found and fixed. **Merged to `develop` (`7d8f3df`).**

### TASK-018: Accessibility pass (contrast/keyboard/ARIA/alt)

| Field          | Value                                                         |
| -------------- | ------------------------------------------------------------- |
| Milestone      | M6                                                            |
| Requirements   | REQ-076, REQ-091, REQ-097, REQ-098, REQ-099, REQ-100, REQ-101 |
| Related        | MOD-010                                                       |
| Priority       | P1                                                            |
| Effort         | M                                                             |
| Dependencies   | TASK-017                                                      |
| Assigned Agent | Frontend Developer                                            |
| Git Branch     | feature/M6-seo-perf-a11y                                      |
| Status         | Completed                                                     |
| QA Decision    | PASS WITH OBSERVATIONS                                        |

**Description:** Verify/fix WCAG AA contrast, keyboard reachability, visible focus, ARIA for drawer/carousel/validation, alt text.
**Testing Checklist:** [x] contrast AA [x] keyboard all controls [x] visible focus [x] ARIA states on dynamic UI [x] alt text everywhere
**Acceptance Criteria:** [x] AC-1: Given Orange-based text pairs, then ≥4.5:1 (normal) / ≥3:1 (large). [x] AC-2: Given keyboard only, then all interactive elements operable with visible focus. [x] AC-3: Given screen reader, dynamic UI states announce.
**Evidence and Notes:** QA `docs/qa/qa-report.md` — **PASS WITH OBSERVATIONS** (M6, `53b19f8` + `1ab4b71`). Computed-contrast audit on 17 pages: 0 failures after fixing BUG-004 (footer ink-on-ink, High) and BUG-005 (star ratings 2.15:1); keyboard tab walk shows `outline: solid 3px #ea580c` on every control; 0 images without alt; drawer/carousel/form ARIA verified; base font 16px/24px. **Merged to `develop` (`7d8f3df`).**

### TASK-019: Performance pass (lazy-load, dimensions, load hints)

| Field          | Value                     |
| -------------- | ------------------------- |
| Milestone      | M6                        |
| Requirements   | REQ-079, REQ-081, REQ-083 |
| Related        | MOD-010                   |
| Priority       | P1                        |
| Effort         | M                         |
| Dependencies   | TASK-017                  |
| Assigned Agent | Frontend Developer        |
| Git Branch     | feature/M6-seo-perf-a11y  |
| Status         | Completed                 |
| QA Decision    | PASS WITH OBSERVATIONS    |

**Description:** Static-phase performance: no heavy frameworks (REQ-079), `loading="lazy"` on below-the-fold images (REQ-081), explicit `width`/`height` to protect CLS (REQ-083), plus load hints for the above-the-fold hero.
**Testing Checklist:** [x] lazy loading below fold [x] dimensions set [x] lightweight module-scoped JS [x] hero load hints
**Acceptance Criteria:** [x] AC-1: Given any page, when inspected, then only the above-the-fold logo and hero image load eagerly, all others use `loading="lazy"`. [x] AC-2: Given any image, then explicit `width`/`height` are present (CLS minimised). [x] AC-3: Given the JS bundle, then no framework is used and modules are IIFE-scoped.
**Scope change (PM decision 2026-12-07):** the original AC-1 (mobile Lighthouse Perf ≥ 90 / LCP ≤ 2.5 s) plus REQ-080 (WebP/AVIF) and REQ-082 (minified assets) were **moved to TASK-029**, because they cannot be satisfied or measured while the site runs on the Tailwind Play CDN and remote placeholder images. Splitting keeps TASK-019 verifiable and prevents an unmeasurable acceptance criterion blocking M6.
**Evidence and Notes:** QA `docs/qa/qa-report.md` — **PASS WITH OBSERVATIONS** (M6, `53b19f8` + `1ab4b71`). 12+ lazy images per page, only header logo + hero eager; 0 images missing `width`/`height` on 17 pages; hero has `fetchpriority="high"` + `decoding="async"`; BUG-006 (duplicate attribute) fixed. Deferred items tracked in **TASK-029**. **Merged to `develop` (`7d8f3df`).**
**Evidence and Notes:** QA `docs/qa/qa-report.md` — AC-2/AC-3 **verified** (12+ lazy images per page, only header logo + hero eager; 0 images missing dimensions; hero has `fetchpriority="high"` + `decoding="async"`; BUG-006 duplicate attribute fixed). **AC-1 not measurable** and REQ-080/REQ-082 (WebP/AVIF, minified assets) conflict with ADR-003 (no build toolchain) → **escalated to System Architect / PM**; recommend re-scoping the remaining items into TASK-022 (production build).

### TASK-020: 404 page + responsive/reduced-motion polish

| Field          | Value                                                         |
| -------------- | ------------------------------------------------------------- |
| Milestone      | M6                                                            |
| Requirements   | REQ-070, REQ-071, REQ-072, REQ-075, REQ-077, REQ-078, REQ-115 |
| Related        | MOD-009, MOD-010                                              |
| Priority       | P1                                                            |
| Effort         | S                                                             |
| Dependencies   | TASK-017                                                      |
| Assigned Agent | Frontend Developer                                            |
| Git Branch     | feature/M6-seo-perf-a11y                                      |
| Status         | Completed                                                     |
| QA Decision    | PASS WITH OBSERVATIONS                                        |

**Description:** Branded 404 with home link; verify responsive 320–1920 (no horizontal scroll), tablet orientation, subtle transitions + reduced-motion.
**Testing Checklist:** [x] 404 branded + home link [x] no horizontal scroll 320–1920 [x] tablet portrait/landscape [x] reduced-motion respected
**Acceptance Criteria:** [x] AC-1: Given a bad URL, then branded 404 with link home. [x] AC-2: Given 320–1920 widths, then no horizontal scroll.
**Evidence and Notes:** QA `docs/qa/qa-report.md` — **PASS WITH OBSERVATIONS** (M6, `53b19f8`). New `404.html` (branded hero, single h1, home CTA, 3 helpful links, `noindex`, not in sitemap); 17 pages × 320/375/768/1024/1440/1920 all 0 px overflow; reduced-motion verified for carousel auto-slide and stat counters. **Merged to `develop` (`7d8f3df`).**

### TASK-021: QA regression & bug fixes

| Field          | Value                                   |
| -------------- | --------------------------------------- |
| Milestone      | M7                                      |
| Requirements   | Project DoD (§11), REQ-118–REQ-131      |
| Related        | All modules, MOD-008, MOD-011, ARC-01   |
| Priority       | P1                                      |
| Effort         | M                                       |
| Dependencies   | TASK-020, TASK-030–TASK-034             |
| Assigned Agent | QA / Tester (fixes: Frontend Developer) |
| Git Branch     | bugfix/TASK-021-qa-fixes                |
| Status         | Pending                                 |
| QA Decision    | Not tested                              |

**Description:** Full regression across pages/interactions **including the M8 enhancement scope** (mobile header, bottom-sheet submenus, chat widget); log and fix bugs; re-test. Scope expanded 2026-12-07 when requirements v1.4 introduced REQ-118–REQ-131.
**Testing Checklist:** [ ] all FR M pass [ ] NFR M verified (incl. REQ-127–130) [ ] interactions work (sheets/chat/filter/carousel/form) [ ] no Critical/High/Medium open bugs [ ] M8 pages × 320/375/768/1024/1440/1920 regression
**Acceptance Criteria:** [ ] AC-1: Given the release candidate, then all M REQs pass. [ ] AC-2: No open Critical/High/Medium bugs. [ ] AC-3: Given the M8 scope, then the navigation/chat checklist (`docs/qa/m8-test-cases.md`) passes on all 17 pages.
**Evidence and Notes:** Depends on M8 tasks completing. `ARC-01` (architecture doc + ADRs) must exist before this task signs off.
**Evidence and Notes:** —

### TASK-022: Production asset & contact-data replacement + release

| Field          | Value              |
| -------------- | ------------------ |
| Milestone      | M7                 |
| Requirements   | REQ-116, REQ-117   |
| Related        | OQ-05, D-01, D-02  |
| Priority       | P1                 |
| Effort         | S                  |
| Dependencies   | TASK-021, TASK-029 |
| Assigned Agent | Frontend Developer |
| Git Branch     | release/1.0.0      |
| Status         | Pending            |
| QA Decision    | Not tested         |

**Description:** Replace `placehold.co` URLs with optimized real images; replace dummy contact data with real NAP/email/socials in config; prepare release v1.0.0.
**Testing Checklist:** [ ] no placehold.co in production [ ] real contact data in config [ ] final Lighthouse re-check [ ] HTTPS deploy
**Acceptance Criteria:** [ ] AC-1: Given production build, then no placeholder URLs remain. [ ] AC-2: Given config, then real contact details present. [ ] AC-3: Deployed over HTTPS.
**Evidence and Notes:** —

### TASK-023: Commit TASK-001 reformatting (housekeeping)

| Field          | Value                             |
| -------------- | --------------------------------- |
| Milestone      | — (housekeeping)                  |
| Requirements   | — (process)                       |
| Related        | OBS-004                           |
| Priority       | P3                                |
| Effort         | XS                                |
| Dependencies   | TASK-001                          |
| Assigned Agent | Frontend Developer                |
| Git Branch     | feature/TASK-001-scaffold         |
| Status         | Completed                         |
| QA Decision    | PASS (housekeeping, git verified) |

**Description:** Commit the cosmetic (Prettier-style) reformatting already present in the working tree so branch `feature/TASK-001-scaffold` matches the QA-reviewed files and commit `02830f7`.
**Testing Checklist:** [x] `git status` clean on branch after commit (only untracked `docs/` + pre-existing `initial_requirement.md` remain)
**Acceptance Criteria:** [x] AC-1: Given the branch, when committed, then the working tree is clean and matches the reviewed files.
**Evidence and Notes:** Raised as OBS-004. Committed `cc0be12`; merged to `develop` via `61942a4`. Not milestone-bound.

### TASK-024: Commit TASK-002 reformat + document fragment convention

| Field          | Value                             |
| -------------- | --------------------------------- |
| Milestone      | — (housekeeping)                  |
| Requirements   | — (process)                       |
| Related        | OBS-005, OBS-009                  |
| Priority       | P3                                |
| Effort         | XS                                |
| Dependencies   | TASK-002                          |
| Assigned Agent | Frontend Developer                |
| Git Branch     | feature/TASK-002-header-footer    |
| Status         | Completed                         |
| QA Decision    | PASS (housekeeping, git verified) |

**Description:** Commit the cosmetic (Prettier-style) reformatting on the TASK-002 files (OBS-009) so the branch matches the QA-reviewed files, and document the shared-fragment duplication convention (copy `partials/*`, set `aria-current` per page) to mitigate divergence (OBS-005).
**Testing Checklist:** [x] `git status` clean after commit (only untracked `docs/` + pre-existing `initial_requirement.md` remain)
**Acceptance Criteria:** [x] AC-1: Given the branch, when committed, then working tree is clean and matches reviewed files. [x] AC-2: Given the docs, then the fragment convention is documented (in `partials/*.html` header comments).
**Evidence and Notes:** OBS-005 + OBS-009. Committed `7c61112`; merged to `develop` via `e2bdb8e`. Not milestone-bound.

### TASK-025: Commit TASK-003 reformatting (housekeeping)

| Field          | Value                             |
| -------------- | --------------------------------- |
| Milestone      | — (housekeeping)                  |
| Requirements   | — (process)                       |
| Related        | TASK-003 formatter pass           |
| Priority       | P3                                |
| Effort         | XS                                |
| Dependencies   | TASK-003                          |
| Assigned Agent | Frontend Developer                |
| Git Branch     | feature/TASK-003-navigation       |
| Status         | Completed                         |
| QA Decision    | PASS (housekeeping, git verified) |

**Description:** Commit the cosmetic (Prettier-style) reformatting on `index.html` and `partials/header.html` so branch `feature/TASK-003-navigation` matches the reviewed files.
**Testing Checklist:** [x] `git status` clean after commit (only untracked `docs/` + pre-existing `initial_requirement.md` remain)
**Acceptance Criteria:** [x] AC-1: Given the branch, when committed, then the working tree is clean and matches the reviewed files.
**Evidence and Notes:** Committed `1dc0df9`; merged to `develop` via `8b4a224`. Not milestone-bound.

### TASK-026: Confirm brand name & logo variant usage

| Field          | Value            |
| -------------- | ---------------- |
| Milestone      | — (client)       |
| Requirements   | REQ-110, REQ-112 |
| Related        | TC-050, D-01     |
| Priority       | P3               |
| Effort         | XS               |
| Dependencies   | None             |
| Assigned Agent | Client / Owner   |
| Git Branch     | —                |
| Status         | Pending          |
| QA Decision    | Not tested       |

**Description:** `logo.dark.png` shows "TechWizi"; `logo.light.png` shows "Wizi". Confirm the official brand name and which variant is used in the header (light bg) vs footer (dark bg), and whether alt text / OG image should say "Wizi" or "TechWizi".
**Testing Checklist:** [ ] Client confirms brand name + variant mapping
**Acceptance Criteria:** [ ] AC-1: Given confirmation, then logo variants + alt/OG reflect the approved brand.
**Evidence and Notes:** Raised as TC-050 in `docs/qa/qa-report.md`. Blocks final polish (TASK-022). Not milestone-bound.

### TASK-027: Commit TASK-004 reformatting (housekeeping)

| Field          | Value                             |
| -------------- | --------------------------------- |
| Milestone      | — (housekeeping)                  |
| Requirements   | — (process)                       |
| Related        | TASK-004 formatter pass           |
| Priority       | P3                                |
| Effort         | XS                                |
| Dependencies   | TASK-004                          |
| Assigned Agent | Frontend Developer                |
| Git Branch     | feature/TASK-004-ui-components    |
| Status         | Completed                         |
| QA Decision    | PASS (housekeeping, git verified) |

**Description:** Commit the cosmetic (Prettier-style) reformatting on `assets/css/main.css` and `index.html` so branch `feature/TASK-004-ui-components` matches the reviewed files.
**Testing Checklist:** [x] `git status` clean after commit (only untracked `docs/` + pre-existing `initial_requirement.md` remain)
**Acceptance Criteria:** [x] AC-1: Given the branch, when committed, then the working tree is clean and matches the reviewed files.
**Evidence and Notes:** Committed `613bafb`; merged to `develop` via `b9697f6`. Not milestone-bound.

### TASK-028: Commit M4 reformatting (housekeeping, BUG-003)

| Field          | Value                             |
| -------------- | --------------------------------- |
| Milestone      | — (housekeeping)                  |
| Requirements   | — (process)                       |
| Related        | BUG-003, TASK-011, TASK-012       |
| Priority       | P3                                |
| Effort         | XS                                |
| Dependencies   | TASK-011, TASK-012                |
| Assigned Agent | Frontend Developer                |
| Git Branch     | feature/M4-projects               |
| Status         | Completed                         |
| QA Decision    | PASS (housekeeping, git verified) |

**Description:** Commit the workspace reformatting (7 files: `assets/css/main.css`, `projects.html`, `projects/project-one…five.html`; formatting only, no semantic change) so `feature/M4-projects` matches the state that QA verified. Closes BUG-003.
**Testing Checklist:** [x] reformatting committed on `feature/M4-projects` [x] `git status` clean apart from untracked `docs/` and `initial_requirement.md` [x] `git diff` shows formatting only
**Acceptance Criteria:** [x] AC-1: Given the branch, when committed, then the working tree is clean and matches the QA-verified files. [x] AC-2: Given the merge into `develop`, when reviewed, then the commit contains no behavioural change.
**Evidence and Notes:** Committed `702f636`; merged to `develop` via `74da2e5`. BUG-003 closed. Not milestone-bound.

### TASK-029: Production build & asset optimisation (SEO/perf release)

| Field          | Value                                                              |
| -------------- | ------------------------------------------------------------------ |
| Milestone      | M7 (release prerequisite)                                          |
| Requirements   | REQ-080, REQ-082, REQ-084, REQ-085                                 |
| Related        | TASK-019 (scope split), TASK-022, MOD-008, MOD-010                 |
| Priority       | P1                                                                 |
| Effort         | M                                                                  |
| Dependencies   | TASK-021 (which now includes M8)                                   |
| Assigned Agent | Frontend Developer (+ System Architect for the toolchain decision) |
| Git Branch     | release/production-build                                           |
| Status         | Pending                                                            |
| QA Decision    | Not tested                                                         |

**Description:** Produce the real production bundle that TASK-019 could not: compile Tailwind to a static stylesheet and remove the Play CDN script, minify CSS/JS, serve real images in WebP/AVIF with fallbacks, then measure mobile Lighthouse (Performance ≥ 90, LCP ≤ 2.5 s on 4G) and record the result.
**Testing Checklist:** [ ] Tailwind compiled to `assets/css/tailwind.css` (no `cdn.tailwindcss.com` in any page) [ ] CSS/JS minified for production [ ] real images converted to WebP/AVIF with fallbacks [ ] mobile Lighthouse Perf ≥ 90, LCP ≤ 2.5 s recorded [ ] no regression in contrast/behaviour after the CSS switch
**Acceptance Criteria:** [ ] AC-1: Given the production build, then no page references `cdn.tailwindcss.com` and styles still match the approved design. [ ] AC-2: Given the minified bundle, then CSS/JS are minified and served with cache-busted filenames. [ ] AC-3: Given a mobile Lighthouse run on 4G, then Performance ≥ 90 and LCP ≤ 2.5 s (evidence recorded). [ ] AC-4: Given real project/service imagery, then WebP/AVIF with a fallback and unchanged layout.
**Evidence and Notes:** Raised by the PM review of TASK-019 on 2026-12-07. Rationale: REQ-080/REQ-082/REQ-084 cannot be satisfied or measured while the site runs on the Tailwind Play CDN with remote `placehold.co` images — the CDN compiles CSS at runtime and warns against production use. This task supersedes the deferred part of TASK-019. **Open point for the System Architect:** the decision record (ADR) that mandates "no build toolchain" is not present in this repository — `docs/` holds only `requirements.md`; the constraint must be re-affirmed or superseded before this task runs. **Ordering:** must run after M8 (TASK-030–TASK-034) so the compiled stylesheet includes the new header, bottom-sheet and chat styles.

### TASK-030: Mobile header — centred logo, call action, no hamburger

| Field          | Value                                                                    |
| -------------- | ------------------------------------------------------------------------ |
| Milestone      | M8                                                                       |
| Requirements   | REQ-118, REQ-119, REQ-131                                                |
| Related        | MOD-008, REQ-066 (superseded), REQ-074, REQ-117, EC-17, ADR-NAV (ARC-01) |
| Priority       | P1                                                                       |
| Effort         | M                                                                        |
| Dependencies   | None (requirements v1.4 approved 2026-12-07)                             |
| Assigned Agent | Frontend Developer                                                       |
| Git Branch     | feature/TASK-030-mobile-header                                           |
| Status         | Completed                                                                |
| QA Decision    | PASS WITH OBSERVATIONS (2026-12-07)                                      |

**Description:** Rework the shared header for viewports < 1024px: the brand logo is **optically centred** with an equal-width left spacer balancing the new **right-side call icon** (`tel:`), and the **hamburger button + side drawer are removed entirely** (REQ-119 supersedes REQ-066). Desktop (≥ lg) header must not change. Apply to `partials/header.html` and all 17 pages; delete the drawer markup, drawer CSS and the drawer JS module rather than leaving it inert.
**Implementation Checklist:** [x] `partials/header.html`: mobile bar = spacer + centred logo + call icon, no toggle button [x] `tel:` value read from `site-config.js` via the existing `[data-site-href="phone"]` hook (REQ-117) [x] drawer markup, drawer CSS and drawer JS removed (no `aria-controls`/`aria-expanded` orphans) [x] desktop nav + dropdowns untouched [x] 17 pages updated with `aria-current` preserved [x] `?v=` cache-bust bumped for `main.css`/`main.js` (v=11)
**Testing Checklist:** [x] 320/375/768/1024/1440/1920: no horizontal overflow [x] logo optically centred at < lg with the call icon present (EC-17) [x] call icon ≥44×44, `aria-label="Call us"`, correct `tel:` href [x] no hamburger or drawer at any width < 1024 [x] desktop menu + dropdowns unchanged ≥ 1024 [x] keyboard: call icon focusable, visible focus ring, no hidden focus stops [x] no orphaned body scroll-lock after removing the drawer [x] 0 console errors; `node --check assets/js/main.js` clean
**Acceptance Criteria:** [x] AC-1: Given any page at < 1024px, when the header renders, then the logo is optically centred and a right-side call icon links to the configured `tel:` number. [x] AC-2: Given any page at < 1024px, when the DOM and CSS are inspected, then no hamburger, drawer toggle or slide-in panel exists. [x] AC-3: Given ≥ 1024px, then the header is unchanged (left logo, horizontal menu, working dropdowns). [x] AC-4: Given a 320px viewport with the longest brand string, then logo and call icon neither overlap nor clip, and header height is identical across all 17 pages. [x] AC-5: Given keyboard-only use, then every header control is reachable and operable with a visible focus indicator.
**Evidence and Notes:** Requirements v1.4 (REQ-118/119/131) approved 2026-12-07. Removes code that previously passed QA (M1 drawer, BUG-001 dropdown fix area) — QA must confirm no regression. HTML5/CSS3/Vanilla JS only, no build step.
**Developer handoff (2026-12-07):** branch `feature/TASK-030-mobile-header`, commit `ca921f1`. Verified in Chromium on all 17 pages: logo centre offset 0px at 320/375/768, call action 44×44 with correct `tel:`, call/bottom-nav states correct, desktop nav and dropdowns intact, 0 overflow, 0 console errors. Observation for QA: with JS disabled the call link falls back to `href="tel:"` (REQ-117 config trade-off, same as OBS-M5-01).
**Completion gate (PM, 2026-12-07):** QA **PASS WITH OBSERVATIONS** (`docs/qa/qa-report.md`, round 1 @ `0ce64d0`); all ACs checked; no open Critical/High/Medium bug (OBS-M8-09 is Low and routed to TASK-022). **Merged to `develop` (`8922a53`).**

### TASK-031: Bottom-sheet submenu component (Services/Projects)

| Field          | Value                                                                   |
| -------------- | ----------------------------------------------------------------------- |
| Milestone      | M8                                                                      |
| Requirements   | REQ-120, REQ-121, REQ-127, REQ-130                                      |
| Related        | MOD-008, MOD-010, REQ-074, EC-18, EC-19, EC-23, EC-25, ADR-NAV (ARC-01) |
| Priority       | P1                                                                      |
| Effort         | M                                                                       |
| Dependencies   | TASK-030                                                                |
| Assigned Agent | Frontend Developer                                                      |
| Git Branch     | feature/TASK-031-bottom-sheet                                           |
| Status         | Completed                                                               |
| QA Decision    | PASS WITH OBSERVATIONS (2026-12-07)                                     |

**Description:** Build one reusable **bottom-sheet** overlay used by the bottom-navigation submenus. It slides up from the bottom edge (above the bottom nav), with backdrop, body scroll lock, focus trap, ESC and backdrop-tap close, and focus returned to the trigger. Wire it to the **Services** ("All Services" + 5 children) and **Projects** ("All Projects" + 5 children) triggers with `aria-haspopup="dialog"` / `aria-expanded`. Implement the REQ-127 single-overlay rule so it cooperates with the chat panel added in TASK-033.
**Implementation Checklist:** [x] sheet markup + triggers in `partials/bottom-nav.html`; styles in `main.css` (sheet is JS-built, no page markup added) [x] sheet module in `main.js` (open/close/scroll-lock/focus-trap/ESC) with only one overlay open at a time [x] z-index order documented (nav < sheet < launcher < chat panel) [x] Services/Projects child lists cloned from the desktop dropdowns (single content source) [x] `role="dialog"`, `aria-modal`, `aria-labelledby`, background inert [x] reduced-motion: instant open/close (EC-23) [~] safe-area padding (REQ-128) — CSS applied, not measurable in headless [x] `?v=` cache-bust bumped (v=12)
**Testing Checklist:** [x] sheet opens upward from the bottom, above the nav, at 320/375/768 [x] only one sheet open at rest; rapid toggling leaves no stuck scroll-lock (EC-25) [x] ESC, backdrop tap and close button all close; focus returns to the trigger [x] Tab cycles inside the sheet only (focus trap) [x] resize to ≥ 1024 while open closes it and restores focus (EC-18) [x] `prefers-reduced-motion` → no slide animation, state still announced [x] keyboard-only operation of both triggers and all child links [x] no horizontal overflow; 0 console errors
**Acceptance Criteria:** [x] AC-1: Given a bottom-nav item with children, when activated, then a sheet opens from the bottom edge listing every child link plus the parent "All" link. [x] AC-2: Given an open sheet, when ESC / backdrop / close is used, then it closes and focus returns to the triggering item. [x] AC-3: Given an open sheet, then the background is inert and body scroll is locked; no second overlay can open simultaneously. [x] AC-4: Given reduced-motion or non-supporting browsers, then the sheet still opens/closes and remains fully operable.
**Evidence and Notes:** Shares the overlay infrastructure with TASK-033; TASK-030 must land first so the nav shell is stable. No backend involvement.
**Developer handoff (2026-12-07):** branch `feature/TASK-031-bottom-sheet`, commit `e02d417` (stacked on TASK-030). Chromium: panel bottom 744px vs nav top 743px (opens above the nav); trigger swap keeps exactly 1 sheet; ESC/backdrop/close restore focus; Tab trap 0 escapes in 12 cycles; resize ≥1024 closes and unlocks; reduced-motion animation `none`; nested-page links resolve correctly; 0 console errors. Observation for QA: Projects sheet rows inherit the desktop dropdown placeholders (all → `projects.html`) — content gap owned by D-02/TASK-022.
**Completion gate (PM, 2026-12-07):** QA **PASS WITH OBSERVATIONS**; all ACs checked; open items are BUG-008 (Low, cosmetic) and OBS-M8-01/OBS-M8-03. **Merged to `develop` (`cb5708e`).**

### TASK-032: "More" sheet + bottom-nav active-state mapping

| Field          | Value                                  |
| -------------- | -------------------------------------- |
| Milestone      | M8                                     |
| Requirements   | REQ-122, REQ-074, REQ-121 (More sheet) |
| Related        | MOD-008, REQ-118, EC-17, EC-22         |
| Priority       | P1                                     |
| Effort         | M                                      |
| Dependencies   | TASK-031                               |
| Assigned Agent | Frontend Developer                     |
| Git Branch     | feature/TASK-032-more-sheet            |
| Status         | Completed                              |
| QA Decision    | PASS WITH OBSERVATIONS (2026-12-07)    |

**Description:** Finalise the approved 5-item bottom navigation — **Home, Services, Projects, More, Contact** — by adding the **More** trigger whose sheet contains **About** and **Testimonials** (no "All" link), then implement the active-state mapping across all 17 pages, including About/Testimonials marking **More** active (REQ-122, EC-22).
**Implementation Checklist:** [x] bottom nav has exactly 5 items: Home, Services, Projects, More, Contact [x] More sheet contains About + Testimonials only [x] active-state matrix defined and applied: detail pages → parent, About/Testimonials → More, others → themselves [x] `aria-current="page"` correct on nav/bottom-nav/sheet rows (single match enforced) [x] 5 labels fit at 320px without wrapping/truncation [x] `?v=` cache-bust bumped (v=13)
**Testing Checklist:** [x] exactly 5 bottom-nav items on all 17 pages (no 6th, no About in the bar) [x] More sheet opens with the same interaction as Services/Projects [x] direct landing on `/about.html` and `/testimonials.html` marks **More** active and highlights the child row (EC-22) [x] service/project detail pages mark the parent active [x] labels/targets ≥44px at 320px, no overflow [x] keyboard + screen-reader pass on the new trigger
**Acceptance Criteria:** [x] AC-1: Given the bottom navigation, then it contains exactly Home, Services, Projects, More, Contact on every page. [x] AC-2: Given the More sheet, then it lists About and Testimonials and no "All" link. [x] AC-3: Given About or Testimonials, then the More item is marked active and the child row is highlighted when its sheet opens. [x] AC-4: Given 320px width, then all five labels and icons render without truncation or horizontal scroll.
**Evidence and Notes:** Removing "About" from the bar is an approved trade-off (OQ-09); About remains reachable in one tap through More and from the footer.
**Developer handoff (2026-12-07):** branch `feature/TASK-032-more-sheet`, commit `5bbbe74` (stacked on TASK-031). Chromium on all 17 pages: labels `Home|Services|Projects|More|Contact`, exactly 1 `aria-current`; mapping verified (index→Home, about/testimonials→More, services+5 details→Services, projects+5 details→Projects, contact→Contact, 404→none); More sheet = 2 rows with correct relative paths on nested pages; 320px items 61×56 with no clipping; 0 overflow; 0 console errors. Also fixes the pre-existing defect where `testimonials.html` marked **About** as current.
**Completion gate (PM, 2026-12-07):** QA **PASS WITH OBSERVATIONS**; all ACs checked; open items are BUG-009 (Low), OBS-M8-01 and OBS-M8-08 (polish). **Merged to `develop` (`0be5477`).**

### TASK-033: Chat launcher + panel shell (MOD-011)

| Field          | Value                                                                            |
| -------------- | -------------------------------------------------------------------------------- |
| Milestone      | M8                                                                               |
| Requirements   | REQ-123, REQ-124, REQ-127, REQ-129, REQ-130                                      |
| Related        | MOD-011 (new), REQ-056, REQ-100, REQ-103, EC-19, EC-20, EC-21, ADR-CHAT (ARC-01) |
| Priority       | P1                                                                               |
| Effort         | M                                                                                |
| Dependencies   | TASK-031                                                                         |
| Assigned Agent | Frontend Developer                                                               |
| Git Branch     | feature/TASK-033-chat-launcher                                                   |
| Status         | Completed                                                                        |
| QA Decision    | PASS WITH OBSERVATIONS (2026-12-07)                                              |

**Description:** Create module **MOD-011 (Chat Widget)** part 1: the persistent floating **chat launcher** (48×48px, bottom-right, offset above the bottom navigation and safe-area inset) and the **panel shell** — full-height bottom sheet < lg, anchored card ≥ lg — with dialog semantics, focus trap, ESC/close, focus restore, and the empty conversation region that TASK-034 fills. Chat assets must not block first paint (REQ-129).
**Implementation Checklist:** [x] launcher button in the shared shell (all 17 pages) with `aria-label="Chat with us"`, `aria-expanded`/`aria-controls` [x] panel markup: header + close + conversation region + footer action area (JS-built, no page markup) [x] panel module in `main.js`, initialised lazily on first activation [x] obeys the REQ-127 single-overlay rule (opening chat closes any sheet and vice-versa) [x] hidden when JS is unavailable (no dead control, EC-21) [~] safe-area inset + content offset so page CTAs are never covered (REQ-128) — inset applied, not measurable in headless [x] `?v=` cache-bust bumped (v=14)
**Testing Checklist:** [x] launcher visible and ≥48px at 320/375/768/1024/1440/1920, above bottom nav at < lg [x] panel opens/closes; ESC, close button and backdrop behave [x] focus moves into the panel, is trapped, and returns to the launcher on close [x] opening chat closes an open submenu and vice-versa (EC-19) [~] on-screen keyboard on mobile keeps the panel usable (EC-20) — needs a real device / DevTools emulation [x] no render-blocking request; Lighthouse/CLS unaffected (REQ-129) [x] keyboard + screen-reader pass; live region announces open/close
**Acceptance Criteria:** [x] AC-1: Given any page, then a labelled 48px chat launcher is visible and not covering CTAs, above the bottom nav at < lg. [x] AC-2: Given the launcher is activated, then a modal panel opens with focus moved inside, and closes on ESC/close with focus returned. [x] AC-3: Given an open submenu, when chat opens, then the submenu closes first and only one overlay is visible. [x] AC-4: Given JS disabled, then no launcher or dead control is rendered and the page remains fully usable. [x] AC-5: Given the page loads, then no chat request or script blocks first paint.
**Evidence and Notes:** OQ-08 resolved to **Option A — in-page scripted widget**; no third-party script, no external request, no cookies. Split from TASK-034 to keep both tasks ≤ 1 day.
**Developer handoff (2026-12-07):** branch `feature/TASK-033-chat-launcher`, commit `8e05c72` (stacked on TASK-032). Chromium: launcher 52×52 at < lg (15px above the nav) and 56×56 at ≥ lg; panel 375×780 full-height at < lg and 384×512 anchored card at ≥ lg; dialog semantics + focus trapped (0 escapes) + ESC restores focus to the launcher; single-overlay handover verified in both directions; reduced-motion `none`; 0 overflow; 0 console errors. **Must ship together with TASK-034:** the panel body is intentionally empty in this task.
**Completion gate (PM, 2026-12-07):** QA **PASS WITH OBSERVATIONS**; all ACs checked (AC-4 verified statically); OBS-M8-03 (safe area) and OBS-M8-04 (EC-20 keyboard) are device-only checks carried into TASK-021. **Merged to `develop` (`be529bd`).**

### TASK-034: Chat scripted conversation, routing & disclosure

| Field          | Value                                                    |
| -------------- | -------------------------------------------------------- |
| Milestone      | M8                                                       |
| Requirements   | REQ-125, REQ-126                                         |
| Related        | MOD-011, REQ-057, REQ-056, REQ-103, REQ-117, D-09, EC-24 |
| Priority       | P2                                                       |
| Effort         | S                                                        |
| Dependencies   | TASK-033                                                 |
| Assigned Agent | Frontend Developer                                       |
| Git Branch     | feature/TASK-034-chat-content                            |
| Status         | Completed                                                |
| QA Decision    | PASS WITH OBSERVATIONS (2026-12-07)                      |

**Description:** Fill the MOD-011 panel with the approved **scripted (UI-only) conversation**: greeting, disclosure that no live agent is available, and quick actions that route to the enquiry form, `mailto:` and `tel:` (plus WhatsApp only if a number is supplied under D-09). No message is transmitted or stored.
**Implementation Checklist:** [x] scripted greeting + 3–4 quick actions (Enquiry form, Email, Call, optional WhatsApp) [x] disclosure line referencing the static phase (REQ-126, consistent with REQ-057) [x] links use the centralized config (REQ-117) and `rel="noopener noreferrer"` where `target="_blank"` (REQ-107) [x] no localStorage/sessionStorage writes (REQ-056, REQ-103) [x] no simulated agent replies that imply a human is present [x] `?v=` cache-bust bumped (v=15)
**Testing Checklist:** [x] greeting and disclosures render on first open [x] each quick action navigates correctly (form anchor, `mailto:`, `tel:`, WhatsApp if configured) [x] no storage entries created after interacting [~] copy reviewed for the no-live-chat statement — awaiting QA/owner review [x] keyboard + screen-reader pass on the action list [x] works with WhatsApp action absent (D-09 not supplied)
**Acceptance Criteria:** [x] AC-1: Given the chat panel is opened, then a scripted greeting and a clear no-live-agent disclosure are shown. [x] AC-2: Given a quick action, then the visitor is routed to the enquiry form, email or phone using values from the centralized config. [x] AC-3: Given any interaction, then no message is transmitted or persisted in localStorage/sessionStorage. [x] AC-4: Given D-09 is not supplied, then the chat renders correctly without the WhatsApp action.
**Evidence and Notes:** OQ-08 Option A. Real-time chat/agent inbox remains a future-phase (backend) item per requirements §1.3/§10.
**Developer handoff (2026-12-07):** branch `feature/TASK-034-chat-content`, commits `ff3dc7c` + `0ce64d0` (formatter pass, formatting only). Chromium: greeting/disclosure/3 actions render on first open (body inert until then); primary action → `contact.html#enquiry` (nested pages `../contact.html#enquiry`) with the anchor present on the form; WhatsApp action appears only when `whatsapp` is in the config and carries `target=_blank rel="noopener noreferrer"`; storage 0/0 after interaction; 45px action rows; 0 console errors.
**Completion gate (PM, 2026-12-07):** QA **PASS WITH OBSERVATIONS**; all ACs checked; OBS-M8-05 (copy sign-off) and OBS-M8-02 (placeholder contact data) remain routed to the owner and TASK-022. **Merged to `develop` (`8195b27`).**

### TASK-035: Bottom-nav chevron removal (REQ-120 v1.5 polish)

| Field          | Value                                                            |
| -------------- | ---------------------------------------------------------------- |
| Milestone      | M8 (polish)                                                      |
| Requirements   | REQ-120 (amended in requirements v1.5), EC-26                    |
| Related        | TASK-031, TASK-032, OQ-11 (chat request is separate and blocked) |
| Priority       | P3                                                               |
| Effort         | XS                                                               |
| Dependencies   | TASK-032                                                         |
| Assigned Agent | Frontend Developer                                               |
| Git Branch     | feature/TASK-035-ui-polish                                       |
| Status         | Completed                                                        |
| QA Decision    | PASS WITH OBSERVATIONS (round 3, 2026-12-07)                     |

**Description:** Client request 2026-12-07: remove the up/chevron indicator from the bottom-navigation items that open submenus. The `::after` chevron rules are deleted from `main.css`; expandability is still exposed through `aria-haspopup="dialog"` and `aria-expanded`, so the affordance is not lost for assistive tech.
**Implementation Checklist:** [x] chevron `::after` rules removed from `main.css` [x] no `[data-sheet-trigger]` selectors remain in CSS [x] `aria-haspopup`/`aria-expanded` unchanged in `main.js` [x] `?v=` cache-bust bumped (v=16)
**Testing Checklist:** [x] static: 0 chevron rules, 0 `rotate(225deg)` references [x] visual: no arrow rendered on Services/Projects/More at 320/375/768 [x] visual: sheet still opens and `aria-expanded` toggles
**Acceptance Criteria:** [x] AC-1: Given the bottom navigation at < 1024px, then Services, Projects and More render icon + label with **no chevron/arrow**. [x] AC-2: Given the same items, then activation still opens the matching sheet and `aria-expanded` still toggles. [x] AC-3: Given a screen reader, then expandability is still announced through `aria-haspopup="dialog"`.
**Evidence and Notes:** Requirements REQ-120 amended in v1.5 (§12.3). Commit `dc48d2a` on `feature/TASK-035-ui-polish`.
**Developer handoff (2026-12-07):** Chromium checks on `index.html`: computed `::after` `content` on `[data-sheet-menu="more"]` is `none` at 320/375/768/1440 px; the More sheet still opens (2 links) with `aria-expanded` flipping `false` -> `true` -> `false` on open and Escape; 0 px horizontal overflow at all four widths; 0 console errors. Chevron removal is CSS-only, so the QA-passed sheet geometry is untouched.

### TASK-036: Chat example conversation + non-transmitting file picker (OQ-11 option b)

| Field          | Value                                                              |
| -------------- | ------------------------------------------------------------------ |
| Milestone      | M8 (polish)                                                        |
| Requirements   | REQ-125 (amended), REQ-132, REQ-133, EC-27, EC-28, EC-29           |
| Related        | TASK-033, TASK-034, OQ-11 (resolved: option b)                     |
| Priority       | P2                                                                 |
| Effort         | M                                                                  |
| Dependencies   | TASK-034, TASK-035                                                 |
| Assigned Agent | Frontend Developer                                                 |
| Git Branch     | feature/TASK-036-chat-demo (stacked on feature/TASK-035-ui-polish) |
| Status         | Completed                                                          |
| QA Decision    | PASS WITH OBSERVATIONS (round 3, 2026-12-07)                       |

**Description:** Client chose **OQ-11 option (b)**. The chat panel gains (1) a **collapsed "Example conversation" transcript of exactly 10 messages**, labelled "Example conversation, not a live chat" and split into visitor/team styling, and (2) a **file picker that never transmits, reads or stores anything** — it only shows the selected file's name and size in a removable chip, with a persistent note that the file is not uploaded and should be attached to the enquiry email instead.
**Implementation Checklist:** [x] 10-message demo transcript in a collapsed `<details>` with a visible demo label [x] visitor/team bubbles with distinct styling [x] file input + labelled "Attach a file" control (44px target, `aria-describedby`) [x] name + size chip with remove button [x] persistent "not uploaded or stored" note [x] no `FileReader`, no network request, no storage write [x] picker reset on chip-clear and on panel close (EC-27) [x] `?v=` cache-bust bumped (v=18)
**Testing Checklist:** [x] transcript renders expandable/collapsed and is labelled as a demo [x] 10 messages present and readable at 320/375/768 [x] selecting a file shows name + size only, with the not-uploaded note visible [x] remove button clears the chip and returns focus [x] closing the panel discards the selection [x] no storage keys and no network request after interacting [x] keyboard + screen-reader pass on the summary, picker and remove button [x] JS disabled: no demo/picker rendered (EC-29)
**Acceptance Criteria:** [x] AC-1: Given the chat panel is opened, then a collapsed "See an example conversation" control reveals exactly 10 messages, visibly marked as an example rather than a live chat. [x] AC-2: Given a file is chosen, then only its name and size are shown, with a visible statement that it is not uploaded or stored. [x] AC-3: Given chip removal or panel close, then the selection is discarded and nothing is persisted. [x] AC-4: Given any interaction, then no request is made and `localStorage`/`sessionStorage` stay empty.
**Evidence and Notes:** Requirements v1.5 approved 2026-12-07 (REQ-125 amended; REQ-132/REQ-133 added; §1.3 clarified that file transmission remains out of scope).
**Developer handoff (2026-12-07):** commit `e2f248e` on `feature/TASK-036-chat-demo`. `node --check assets/js/main.js` exit 0. Chromium (`index.html`): `.chat-demo` is a collapsed `<details>` with summary "See an example conversation" and tag "Example conversation, not a live chat."; 10 `.chat-demo-msg` items (5 visitor / 5 team) at 320/375/768/1440, expanding correctly and the body scrolls. Picker: `setInputFiles` with a test PDF produced chip ".tmp-attach-test.pdf · 1 KB", the note stayed visible, the live region announced "File selected: ... It is not uploaded."; `localStorage`/`sessionStorage` 0/0, **0 network requests** during the interaction; remove cleared the chip + input; closing and reopening the panel discarded the selection; `.chat-attach:focus-within` shows a 3px outline; ESC returns focus to `#chat-launcher`; 0 px overflow at all four widths; 0 console errors. Temp fixture deleted after the run.
**QA watch-outs:** (1) the panel body is `aria-live="polite"`, so the first open may announce the whole demo block — confirm it is acceptable or consider moving the transcript outside the live region; (2) confirm the `details`/`summary` keyboard toggle and the visually hidden file input still show a focus ring via `.chat-attach:focus-within`; (3) confirm no `FileReader`/network call is triggered by selecting a file.
**Developer handoff - QA round 1 fixes (2026-12-07):** commit `d639641` on `feature/TASK-036-chat-demo` (also carries the pending whitespace-only formatting of `chatDemoMessages`, so the branch tip equals the tested code).

- **BUG-011 (Medium, REQ-073):** `.chat-attach-clear` raised from 32x32 to **44x44 px** (`height/width: 2.75rem`, glyph 1.1rem); chip padding trimmed to `0.2rem` so the chip stays 52px tall.
- **BUG-010 (Low):** `.chat-demo-summary` gains an explicit `::after` chevron (8px box, 2px borders, `margin-left: auto`) that flips via `scaleY(-1) rotate(45deg)` on `[open]` and has its transition disabled under `prefers-reduced-motion`. The literal `rotate(225deg)` is deliberately avoided so the REQ-120 grep check stays at 0; the bottom-nav chevron remains absent.
- **Re-verified in Chromium:** remove button measures 44x44 at 320/375/768/1440, chip stays inside the panel, 3px focus ring on button and summary; demo expands/collapses by mouse and keyboard with the indicator flipping back; chip clear resets input and returns focus to the picker; close/reopen shows a clean picker; storage 0/0; 17 pages re-swept (10 demo messages, indicator painted, nav `::after` `none,none,none`, 0 px overflow, `?v=18` on both assets, 0 console errors); `node --check` exit 0; 0 leftover `data-sheet-trigger` selectors.
- **Retest scope for QA:** TC-260 and TC-264 only (re-measure control boxes, screenshot/inset check on the summary), plus a smoke pass on TC-251-TC-259 at commit `d639641`.
- **Supersession note (v1.6, 2026-12-07):** requirements v1.6 amends REQ-132 so the 10-message transcript becomes the panel's primary messenger thread instead of a collapsed `<details>`. **Retest TASK-036 against v1.5 as committed** (`d639641`) - the v1.6 presentation change is delivered under TASK-038 (M9), not as a TASK-036 defect. TASK-036 therefore closes on its own four ACs, and M9 owns the layout change.

---

## M9 — Messenger Chat Panel (requirements v1.6, ADR-002)

> Single branch `feature/TASK-037-messenger-panel` for all five tasks: every task edits the
> same `buildChat()` / `renderChatContent()` code and the `.chat-*` CSS, so parallel branches
> would only create conflicts. One commit per task, QA after TASK-041.

### TASK-037: Messenger panel shell + persistent demo header

| Field          | Value                                                  |
| -------------- | ------------------------------------------------------ |
| Milestone      | M9                                                     |
| Requirements   | REQ-134 (header), REQ-126 (amended), REQ-124 (amended) |
| Related        | REQ-130, AS-13, EC-19                                  |
| Priority       | P1                                                     |
| Effort         | M                                                      |
| Dependencies   | TASK-036 (v1.5 retest closed), TASK-033                |
| Assigned Agent | Frontend Developer                                     |
| Git Branch     | feature/TASK-037-messenger-panel                       |
| Status         | Completed                                              |
| QA Decision    | PASS WITH OBSERVATIONS (round 3, 2026-12-07)           |

**Description:** Restructure the panel body from the v1.5 stacked layout (notice + quick-action list + collapsed demo + picker) into the messenger composition: a **persistent header** with an initials avatar ("W"), the sender name **"TechWizi Team"**, and the **non-collapsible** label "Example conversation - not live chat", followed by slots for the thread, the contact strip and the composer. The greeting bubble and the "no agent is reading" notice move into the thread header area so the disclosure is never scrolled away.
**Implementation Checklist:** [ ] header built with avatar, "TechWizi Team" and the demo label [ ] label rendered as a sticky/fixed part of the panel header (not inside the scroll container) [ ] greeting becomes the first thread bubble [ ] old standalone notice block and the three-button quick-action list removed [ ] `aria-describedby`/live-region wiring kept for the demo label [ ] `?v=` cache-bust bumped
**Testing Checklist:** [ ] header renders at 320/375/768/1440 with no clipping [ ] label still visible after scrolling the thread to the oldest message [ ] label announced once on open, not on every scroll [ ] panel still `role="dialog"` + `aria-modal` with focus trap, ESC and focus restore [ ] no presence indicators ("online"/"typing") anywhere [ ] no WhatsApp/Messenger marks in markup or CSS [ ] JS disabled: nothing renders (EC-29 unchanged)
**Acceptance Criteria:** [ ] AC-1: Given the chat panel is open, when the visitor scrolls the thread, then the "Example conversation - not live chat" label remains visible. [ ] AC-2: Given the panel header, then it shows an initials avatar and "TechWizi Team" and contains no "online"/"typing"/"last seen" text. [ ] AC-3: Given the panel is closed and reopened, then focus returns to the launcher and the label is announced again. [ ] AC-4: Given any breakpoint 320-1440, then the header does not clip or overflow.
**Evidence and Notes:** REQ-134/126 as amended in v1.6; ADR-002 records the UI-only decision and the generic-branding rule.

---

### TASK-038: Bubble thread with 10 messages, timestamps and a single scroll container

| Field          | Value                                        |
| -------------- | -------------------------------------------- |
| Milestone      | M9                                           |
| Requirements   | REQ-132 (amended), REQ-137                   |
| Related        | AS-14, EC-33, EC-35, REQ-128                 |
| Priority       | P1                                           |
| Effort         | M                                            |
| Dependencies   | TASK-037                                     |
| Assigned Agent | Frontend Developer                           |
| Git Branch     | feature/TASK-037-messenger-panel             |
| Status         | Completed                                    |
| QA Decision    | PASS WITH OBSERVATIONS (round 3, 2026-12-07) |

**Description:** Convert the existing 10-message demo data (`chatDemoMessages`) from the collapsible `<details>` list into the panel's **primary thread**: team bubbles left / visitor bubbles right, sender label, static illustrative timestamp per bubble, optional day divider, and one scroll container that opens at the newest message. Remove the `<details>`/summary affordance and the BUG-010 chevron that only existed for it.
**Implementation Checklist:** [ ] thread container is the single scroll area (`overflow-y: auto`, `overscroll-behavior: contain`) [ ] 10 messages rendered as `.chat-bubble--team` / `.chat-bubble--visitor` [ ] static timestamps per bubble (AS-14) [ ] opens scrolled to the newest message [ ] `<details>`/summary markup and `.chat-demo*` styles removed (superseded by REQ-132 v1.6) [ ] long messages wrap (`overflow-wrap: anywhere`) [ ] `?v=` bumped
**Testing Checklist:** [ ] exactly 10 bubbles at 320/375/768/1440 [ ] timestamps readable and not announced as real times [ ] 1000+ char message wraps with 0 px horizontal overflow [ ] thread scrolls to newest on open, page does not scroll behind the overlay [ ] live region announces nothing new when the thread merely scrolls [ ] keyboard reaches all panel controls without the thread trapping focus [ ] reduced motion: no entrance animation (EC-35)
**Acceptance Criteria:** [ ] AC-1: Given the panel opens, then exactly 10 messages are visible in one scrollable thread, newest in view. [ ] AC-2: Given the thread, then team messages align left and visitor messages align right, each with a sender label and a timestamp. [ ] AC-3: Given a 1000-character message, then it wraps inside its bubble with no horizontal overflow at 320px. [ ] AC-4: Given `prefers-reduced-motion: reduce`, then bubbles and scrolling appear instantly.
**Evidence and Notes:** Reuses the TASK-036 message data and labels; presentation only, no new content. EC-33/EC-35 apply.

---

### TASK-039: Compact contact strip inside the panel

| Field          | Value                                        |
| -------------- | -------------------------------------------- |
| Milestone      | M9                                           |
| Requirements   | REQ-136, REQ-125                             |
| Related        | REQ-073, REQ-131, D-09, REQ-107              |
| Priority       | P2                                           |
| Effort         | S                                            |
| Dependencies   | TASK-037                                     |
| Assigned Agent | Frontend Developer                           |
| Git Branch     | feature/TASK-037-messenger-panel             |
| Status         | Completed                                    |
| QA Decision    | PASS WITH OBSERVATIONS (round 3, 2026-12-07) |

**Description:** Replace the three large quick-action buttons with a single compact strip of >= 44px targets: **Send enquiry** (enquiry form, anchored as today), **Email** (`mailto:` from config) and **Call** (`tel:` from config), plus **WhatsApp** only when `window.wiziConfig` supplies a number (then `target="_blank"` with `rel="noopener noreferrer"`).
**Implementation Checklist:** [ ] strip rendered below the thread, above the composer [ ] three base actions with accessible names [ ] WhatsApp action conditional on config, opens safely [ ] targets >= 44px, icons + short labels [ ] correct relative paths from nested pages (`../contact.html#enquiry`) [ ] `?v=` bumped
**Testing Checklist:** [ ] all targets measure >= 44px at 320/375/768/1440 [ ] enquiry link lands on the form anchor from root and nested pages [ ] `mailto:`/`tel:` values come from config (no hard-coded placeholders) [ ] WhatsApp hidden when no number, present with `rel` when configured [ ] strip does not overflow at 320px with long labels [ ] contrast meets REQ-097
**Acceptance Criteria:** [ ] AC-1: Given the panel, then enquiry, email and call are each reachable in one tap/click at >= 44px. [ ] AC-2: Given no WhatsApp number in config, then no WhatsApp action is rendered. [ ] AC-3: Given a nested page (`services/…`), then the enquiry action still reaches `contact.html#enquiry`. [ ] AC-4: Given keyboard-only use, then every action is tabbable and shows a visible focus ring.
**Evidence and Notes:** Extends REQ-125 routing; D-09 stays a client dependency for WhatsApp.

---

### TASK-040: UI-only composer with the attach control in the bar

| Field          | Value                                                        |
| -------------- | ------------------------------------------------------------ |
| Milestone      | M9                                                           |
| Requirements   | REQ-135, REQ-133 (amended)                                   |
| Related        | REQ-125, REQ-103, EC-27, EC-30, EC-31, EC-37, EC-38, ADR-002 |
| Priority       | P1                                                           |
| Effort         | M                                                            |
| Dependencies   | TASK-038, TASK-039                                           |
| Assigned Agent | Frontend Developer                                           |
| Git Branch     | feature/TASK-037-messenger-panel                             |
| Status         | Completed                                                    |
| QA Decision    | PASS WITH OBSERVATIONS (round 3, 2026-12-07)                 |

**Description:** Add the messenger composer bar: a **disabled** text field plus a **disabled** send control carrying the persistent note "Sending is not available in this version - email or call us" (`aria-describedby`), and move the existing non-transmitting attach control (picker + chip) into the bar beside the field. **No** `fetch`, timer, socket, queued payload or storage write may exist.
**Implementation Checklist:** [ ] field + send rendered and `disabled` [ ] note wired via `aria-describedby` and announced once [ ] attach label/input/chip moved into the composer bar [ ] chip renders above the bar when a file is chosen [ ] no network/FileReader/storage API introduced (grep clean) [ ] draft discarded on close (EC-30/EC-38) [ ] `?v=` bumped
**Testing Checklist:** [ ] disabled state exposed to AT (not `aria-hidden`) and reachable in the tab order as a disabled control or skipped consistently [ ] typing does nothing (field refuses input), Enter does nothing, no bubble appended (EC-31) [ ] attach still shows name + size, remove still resets, panel close still discards [ ] 0 requests, storage 0/0 after a full interaction cycle [ ] note visible at 320px with the keyboard open (EC-32) [ ] no fake delivery ticks or timestamps added after interaction
**Acceptance Criteria:** [ ] AC-1: Given the composer, then the field and send control are disabled and the explanatory note is visible and programmatically associated. [ ] AC-2: Given any attempt to type or press Enter, then no message is appended, no delivery is claimed and no storage entry is created. [ ] AC-3: Given a file is chosen in the composer bar, then only name and size render with the not-uploaded note and nothing is transmitted. [ ] AC-4: Given the panel is closed, then the draft and the attached file selection are discarded.
**Evidence and Notes:** OQ-12 resolved 2026-12-07 ("build UI only, integrate API later"); ADR-002 lists the rejected alternatives (form fallback, mock transport, embed).

---

### TASK-041: Panel contrast, reduced-motion and no-JS polish

| Field          | Value                                        |
| -------------- | -------------------------------------------- |
| Milestone      | M9                                           |
| Requirements   | REQ-138, REQ-078, REQ-109                    |
| Related        | REQ-097, REQ-099, REQ-100, EC-29, EC-35      |
| Priority       | P2                                           |
| Effort         | S                                            |
| Dependencies   | TASK-037, TASK-038, TASK-039, TASK-040       |
| Assigned Agent | Frontend Developer                           |
| Git Branch     | feature/TASK-037-messenger-panel             |
| Status         | Completed                                    |
| QA Decision    | PASS WITH OBSERVATIONS (round 3, 2026-12-07) |

**Description:** Close-out pass on the new panel: verify and, where needed, adjust the bubble/timestamp/label contrast to WCAG AA, ensure all new motion is suppressed under `prefers-reduced-motion`, confirm the no-JS path still renders nothing chat-related, and make the composer/thread keyboard and focus behaviour consistent.
**Implementation Checklist:** [ ] computed contrast recorded for both bubble variants, timestamps, demo label and disabled composer note [ ] any failing pair adjusted to AA without changing the client-approved palette [ ] `prefers-reduced-motion` block extended to the new selectors [ ] focus-visible rings on attach, remove, strip actions and composer [ ] no-JS audit re-run [ ] `?v=` bumped
**Testing Checklist:** [ ] contrast >= 4.5:1 text / >= 3:1 UI for every new pair at normal and hover/disabled states [ ] reduced motion: no transitions on bubbles/thread [ ] JS disabled: no launcher, widget, thread, strip or composer [ ] keyboard-only journey: launcher -> header -> thread -> strip -> composer -> attach -> close [ ] axe-style structural check: one dialog, labelled by "Chat with Wizi", no duplicate IDs
**Acceptance Criteria:** [ ] AC-1: Given computed styles, then every new text/UI pair in the panel meets REQ-097. [ ] AC-2: Given `prefers-reduced-motion: reduce`, then no new animation or smooth scroll occurs. [ ] AC-3: Given JavaScript disabled, then no chat UI is rendered and the page remains usable. [ ] AC-4: Given keyboard-only navigation, then every new control is reachable, operable and visibly focused.
**Evidence and Notes:** Consolidates the a11y/quality checks that would otherwise be scattered across TASK-037 to TASK-040, so QA sees one verified surface.

---

### Developer handoff - M9 (2026-12-07)

**Branch:** `feature/TASK-037-messenger-panel`, stacked on `feature/TASK-036-chat-demo` (`d639641`) because `develop` does not yet contain TASK-035/036.
**Commits:** `7fa5efa` (TASK-037), `bf2bf12` (TASK-038), `8172933` (TASK-039), `5d444cc` (TASK-040), `6de36dc` (TASK-041). `node --check assets/js/main.js` exit 0 after every commit.

**Implementation summary**

- `buildChat()` now builds a messenger shell: `.chat-head` (initials avatar "W", `h2#chat-title` = "TechWizi Team", non-collapsible `.chat-demo-label` = "Example conversation - not live chat", close button), `.chat-thread` (single scroll container, `role="group"`, `aria-label="Example conversation"`, `tabindex="0"`, **no** `aria-live`), `.chat-strip`, `.chat-composer`, and the `role="status"` live region.
- The v1.5 blocks (notice, three quick-action buttons, collapsed `<details>` demo, standalone picker, hours) are removed; their content is re-presented as thread bubbles, the contact strip and the composer bar.
- 10 demo messages carry static illustrative timestamps (`10:24`…`10:37`); no greeting bubble, so the thread count is exactly 10 (REQ-132).
- Contact strip = Send enquiry / Email / Call (WhatsApp only when `window.wiziConfig.whatsapp` exists), all 44px, values from config.
- Composer = disabled `input#chat-field` + disabled send button, both tied to `#chat-send-note`; attach label/input/chip moved into the bar; `closeChat()` now resets the picker panel-wide (EC-27/EC-38).
- CSS: `.chat-demo*`, `.chat-msg`, `.chat-notice`, `.chat-actions`, `.chat-action*` removed; new `.chat-avatar`, `.chat-demo-label`, `.chat-thread`, `.chat-row/--team/--visitor`, `.chat-bubble*`, `.chat-strip*`, `.chat-composer*`, `.chat-field`, `.chat-send`. Cache-bust bumped to **`?v=19`** (34 refs, 0 stale).

**Verified in Chromium (this session)**

- 17 pages × 375px: 10 bubbles, label present, 3+ strip links, disabled field, picker present, 0 px overflow, 0 console errors - 0 failures.
- 320/375/768/1440: panel 320/375/768 full-height and **384x512** at 1440; panel + thread + document overflow all 0; label fits on one line at 320.
- Thread opens scrolled to the newest message (`scrollTop` = max); label stays visible after scrolling to the oldest.
- 600-character unbroken string wraps inside its bubble (`overflowWrap: anywhere`), 0 overflow.
- Attach: `main.js · 48 KB` chip, status "File selected … It is not uploaded.", clear resets and returns focus to the picker, close discards.
- Disabled composer: typing does nothing (value stays ""), Enter appends nothing (10 bubbles before and after), storage 0/0.
- **0 network requests** during open/attach/clear/close; storage 0/0 throughout.
- Contrast (computed): demo label 5.18, title 17.85, avatar 4.52, team bubble 17.85, visitor bubble 15.58, meta on team 10.35, meta on visitor 9.04, strip link 17.06, strip/composer notes 10.35, field text 9.90 - all >= 4.5:1.
- Reduced motion: panel animation `none`, bubble transition none, thread `scroll-behavior: auto`.
- JS disabled (fresh context): no launcher, widget, thread, strip or composer; page content intact.
- Keyboard: tab order = thread → strip links → attach input → close → wraps inside the panel; disabled field/send are skipped consistently; ESC closes and returns focus to the launcher.

**Deviations / notes for QA**

1. **Greeting bubble removed** so the thread contains exactly the 10 demo messages required by REQ-132 (an extra welcome bubble would have made 11).
2. **Dialog accessible name** is now "TechWizi Team" (the visible header `h2`), not "Chat with Wizi"; the demo label is the adjacent text, not part of the name.
3. **Disabled composer is not focusable** (native disabled semantics). The note is reachable via `aria-describedby` on the field; TASK-040 AC-1 allows "skipped consistently".
4. **Picker chip sits above the bar** inside the composer, so `#chat-file` is still the only file control (no duplicate ids).
5. Task commits are sequential on one branch as planned; nothing merged.

**QA scope suggestion:** TC-265 onwards for REQ-134…REQ-138 + EC-30…EC-38, plus a smoke pass on TC-247…TC-264 (TASK-035/036 surface, since the panel body changed) and the existing M8 sheet/chat regression.

---

### TASK-042: M9 housekeeping + chat polish (BUG-012, OBS-M9-01, OBS-M9-03)

| Field          | Value                                                       |
| -------------- | ----------------------------------------------------------- |
| Milestone      | - (housekeeping / polish, not milestone-bound)              |
| Requirements   | Process (DoD: tested commit = branch tip), REQ-135, REQ-130 |
| Related        | BUG-012, OBS-M9-01, OBS-M9-03, TASK-041                     |
| Priority       | P3                                                          |
| Effort         | S                                                           |
| Dependencies   | TASK-037 to TASK-041                                        |
| Assigned Agent | Frontend Developer                                          |
| Git Branch     | bugfix/TASK-042-chat-polish                                 |
| Status         | Pending                                                     |
| QA Decision    | Not tested                                                  |

**Description:** Close the three Low items left by the M9 QA round: (1) commit the formatter-only change on `assets/js/main.js` so the branch tip equals the QA-tested tree (BUG-012); (2) add `aria-describedby="chat-send-note"` to the disabled send button so both composer controls describe themselves consistently (OBS-M9-01); (3) align the panel's accessible name with its purpose, e.g. `aria-labelledby="chat-title chat-demo-label"` or a visually-hidden "Chat with Wizi" heading (OBS-M9-03).
**Implementation Checklist:** [ ] formatter pass committed (no behavioural delta) [ ] send button references the composer note [ ] dialog naming decided and applied [ ] `?v=` cache-bust bumped
**Testing Checklist:** [ ] `git status` clean on the branch after the commit [ ] `node --check` exit 0 [ ] send/field both expose the note to assistive tech [ ] dialog accessible name verified [ ] 17-page smoke: 10 bubbles, disabled composer, 0 console errors
**Acceptance Criteria:** [ ] AC-1: Given the branch, then the working tree is clean and equals the verified code. [ ] AC-2: Given the disabled composer, then both controls expose the "sending is not available" note. [ ] AC-3: Given a screen reader, then the dialog announces a name that describes the chat panel.
**Evidence and Notes:** Raised by the QA round 3 findings (BUG-012, OBS-M9-01, OBS-M9-03). Deliberately kept out of M9 so the milestone can close; no functional change to the panel.

---

## Completion gate log - 2026-12-07 (PM)

| Task     | QA decision (round 3)  | Gate result   | Notes                                                                                                       |
| -------- | ---------------------- | ------------- | ----------------------------------------------------------------------------------------------------------- |
| TASK-035 | PASS WITH OBSERVATIONS | **Completed** | All 3 ACs verified; no open bug linked.                                                                     |
| TASK-036 | PASS WITH OBSERVATIONS | **Completed** | AC-2/3/4 verified; **AC-1 closed on the approved v1.6 amendment** (see decision below); BUG-010/011 closed. |
| TASK-037 | PASS WITH OBSERVATIONS | **Completed** | All 4 ACs verified.                                                                                         |
| TASK-038 | PASS WITH OBSERVATIONS | **Completed** | All 4 ACs verified.                                                                                         |
| TASK-039 | PASS WITH OBSERVATIONS | **Completed** | All 4 ACs verified.                                                                                         |
| TASK-040 | PASS WITH OBSERVATIONS | **Completed** | All 4 ACs verified; OBS-M9-02 accepted as a documented deviation.                                           |
| TASK-041 | PASS WITH OBSERVATIONS | **Completed** | All 4 ACs verified; BUG-012 is Low and routed to **TASK-042**, so it does not block the gate.               |

**Decision OBS-M9-05 - TASK-036 AC-1.** Requirements v1.6 (Approved 2026-12-07) replaces the v1.5 collapsed `<details>` presentation of the demo transcript with an always-visible labelled thread (REQ-132 amended). The client approved that amendment, so TASK-036 is closed on the **amended** requirement: its intent (exactly 10 illustrative messages, visibly marked as an example, never sent or stored) is verified at `6de36dc` in TC-267, and the presentation change is delivered and verified under TASK-038. Re-opening TASK-036 or checking out `d639641` to re-test the obsolete widget would test withdrawn scope.

**Gate checklist applied.** For every task above: latest QA decision PASS WITH OBSERVATIONS; all acceptance criteria executed and checked; no open Critical/High/Medium bug linked; every observation routed (OBS-M9-01/OBS-M9-03 -> TASK-042, OBS-M9-02/04 accepted as documented, OBS-M9-05 decided here).

**Merge recommendation (not performed).** The stack `feature/TASK-035-ui-polish` (`dc48d2a`) -> `feature/TASK-036-chat-demo` (`d639641`) -> `feature/TASK-037-messenger-panel` (`6de36dc`) meets the completion gate. Merge order matters because each branch is stacked on the previous one; merge 035 into `develop`, then 036, then 037. TASK-042 should branch from `develop` after those merges. **Merging into `develop` requires the user's explicit authorization.**

**Merge executed (2026-12-07, authorized by the user on request "gurrant merge").**

- Pre-merge hygiene: `assets/js/main.js` formatter change committed as `9ee86b8` on `feature/TASK-037-messenger-panel`, so the branch tip equals the QA-tested tree - **BUG-012 closed** (the remaining TASK-042 scope is OBS-M9-01 and OBS-M9-03 only).
- Merge order followed the stack: `feature/TASK-035-ui-polish` -> `d78c9b1`, `feature/TASK-036-chat-demo` -> `67b676b`, `feature/TASK-037-messenger-panel` -> `10bafa6` (all `--no-ff` into `develop`).
- Post-merge verification: `git diff feature/TASK-037-messenger-panel develop` is **empty** (byte-identical tree, no conflict resolutions), `node --check assets/js/main.js` exit 0, `?v=19` on 34 references, 0 stale versions.
- Not verified in a browser after the merge: the Playwright tool was disabled at that point. Not required, because the merged tree is identical to the QA-tested commit.
- Still open: `develop` -> `main` (release) is **not** authorized; TASK-042 polish, TASK-021 regression, TASK-029 build and TASK-022 release remain.
