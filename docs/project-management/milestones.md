# Milestones — TechWizi Static Business Portfolio

| Field       | Value                                                           |
| ----------- | --------------------------------------------------------------- |
| Document ID | PM-MS-001                                                       |
| Version     | 1.2                                                             |
| Status      | Active                                                          |
| Based on    | `docs/requirements.md` v1.6 (Approved 2026-12-07), `roadmap.md` |

Each milestone lists goal, covered requirements, dependencies and exit criteria. A milestone is **Done** only when all its tasks are `Completed` per the completion gate.

---

## M1 — Foundation & Design System

- **Goal:** Project scaffold, Tailwind + design tokens (Orange, Poppins/Inter), shared header/footer, responsive navigation (desktop menu, mobile drawer, bottom nav), and base UI components ready for all pages.
- **Covers:** REQ-063, 064, 065, 066, 067, 069, 073, 074, 085, 101, 110, 111, 112, 113, 114.
- **Dependencies:** None.
- **Exit criteria:**
  - Tailwind configured with design tokens (primary `Orange`, secondary/neutral, semantic); Poppins (headings) + Inter (body) loaded.
  - Shared header/footer partials used by every page template; active nav state works.
  - Desktop menu, mobile drawer (focus trap + ESC) and mobile bottom nav (Home, Services, Projects, About, Contact) functional.
  - Base components (buttons, cards, form inputs) styled and documented as reusable.

## M2 — Home & About

- **Goal:** Complete Home and About pages with real sections per requirements.
- **Covers:** REQ-001, 002, 003, 004, 005, 006, 007, 008, 009, 010, 011, 012, 013, 014, 015, 016, 017.
- **Dependencies:** M1.
- **Exit criteria:**
  - Home: hero + CTA, overview, ≥3 services & ≥3 projects previews, value props, stats counter (reduced-motion aware), testimonials preview, CTAs, contact info, footer.
  - About: intro, history, mission/vision, ≥3 core values, achievements, optional team & images.
  - Both pages responsive 320–1920px, no horizontal scroll.

## M3 — Services

- **Goal:** Services listing + 5 service detail pages driven by shared template.
- **Covers:** REQ-018, 019, 020, 021, 022, 023, 024, 025, 026, 027, 028, 029, 030.
- **Dependencies:** M1, M2.
- **Exit criteria:**
  - Listing shows all 5 services as cards (image + alt, title, short desc, View Details, CTA).
  - 5 detail pages (`services/service-*.html`) with title, featured image, description, features, benefits, related services, enquiry button.
  - Clean static URLs; title matches listing.

## M4 — Projects

- **Goal:** Projects listing with client-side category filtering + 5 project detail pages.
- **Covers:** REQ-031, 032, 033, 034, 035, 036, 037, 038, 039, 040, 041, 042, 043, 044.
- **Dependencies:** M1, M2.
- **Exit criteria:**
  - Listing shows 5 projects with thumbnail, title, short desc, category, View Details.
  - Category filter (5 categories + All) filters client-side, active state, no reload; keyboard operable.
  - 5 detail pages with gallery, category, optional client/date/URL (safe external links), related projects.

## M5 — Testimonials & Contact (incl. Enquiry Form)

- **Goal:** Testimonials carousel, Contact page, and validated enquiry form; centralized contact config.
- **Covers:** REQ-045, 046, 047, 048, 049, 050, 051, 052, 053, 054, 055, 056, 057, 058, 059, 060, 061, 062, 102, 103, 117.
- **Dependencies:** M3, M4.
- **Exit criteria:**
  - Testimonials: 10 entries, JS carousel (swipe, prev/next, pagination, optional auto-slide; 2–3 desktop / 1 mobile; keyboard + reduced-motion).
  - Contact: NAP, `tel:`/`mailto:`, Get Directions link, socials, optional hours.
  - Enquiry form: all fields, required/email/phone validation, inline `aria-describedby` errors, success/invalid feedback, no localStorage persistence, backend-less notice.
  - All contact details sourced from single centralized config (REQ-117).

## M6 — SEO, Performance, Accessibility, 404 & Polish

- **Goal:** Meet all M non-functional requirements and add branded 404.
- **Covers:** REQ-070, 071, 072, 075, 076, 077, 078, 079, 080, 081, 082, 083, 084, 086, 087, 088, 089, 090, 091, 092, 093, 094, 095, 096, 097, 098, 099, 100, 101, 104, 105, 106, 107, 108, 109, 115, 116.
- **Dependencies:** M2, M3, M4, M5.
- **Exit criteria:**
  - Unique title/meta/canonical + OG per page; semantic HTML; single `h1`; alt text; favicon, robots.txt, sitemap.xml present.
  - Images lazy-loaded with explicit dimensions; WebP/AVIF with fallbacks; minified prod assets; CLS minimized.
  - WCAG AA contrast, keyboard nav, visible focus, ARIA on dynamic UI.
  - Branded 404; smooth scroll; reduced-motion respected; cross-browser verified.
  - Lighthouse targets met (Perf ≥ 90, A11y ≥ 90, SEO ≥ 95; LCP ≤ 2.5s on 4G).

## M7 — QA & Release

- **Goal:** Full regression across the delivered scope (including M8), bug fixes, and production release.
- **Covers:** Project-Level DoD (§11 requirements), including the M8 enhancement requirements.
- **Dependencies:** M6, **M8**.
- **Exit criteria:**
  - QA regression pass; no open Critical/High/Medium bugs.
  - Placeholders replaced with optimized real images; dummy contact data replaced (OQ-05).
  - Release `v1.0.0` merged to `main` (with authorization), deployed over HTTPS.

## M8 — Navigation & Chat Enhancements (v1.4 scope)

- **Goal:** Replace the mobile navigation model with the approved design — centred header logo + right-side call action, **no hamburger**, a 5-item bottom navigation whose submenus open as bottom sheets — and add the front-end only floating chat widget (MOD-011).
- **Covers:** REQ-118, 119, 120, 121, 122, 123, 124, 125, 126, 131 (extends REQ-073, 074, 100; supersedes REQ-066); NFRs REQ-127, 128, 129, 130.
- **Dependencies:** M1 (shared header/bottom-nav components), M6 (a11y/performance baseline). Requirements v1.4 approved 2026-12-07. **ARC-01** (`docs/system-architecture.md` + navigation-model and chat-channel ADRs) is required **before M8 exit**, not before implementation.
- **Exit criteria:**
  - Header at `< lg` shows an optically centred logo and a 44px `tel:` call action; no hamburger, drawer markup, drawer CSS or drawer JS remains.
  - Bottom navigation has **exactly** Home, Services, Projects, More, Contact; Services/Projects/More each open an upward bottom sheet with the correct links (5 services + All, 5 projects + All, About + Testimonials).
  - Child pages mark the correct parent active (including About/Testimonials → **More**); only one overlay is ever open; scroll lock always released.
  - Floating chat launcher (48px, above the bottom nav) opens a modal panel with a scripted greeting and quick actions routing to the enquiry form / email / phone; disclosure states no live agent.
  - Overlays meet REQ-130 (dialog role, focus trap, ESC, focus restore, live-region announcements) and REQ-128 (safe-area + content offset) at 320/375/768/1024px.
- **Status:** **7/7 tasks Completed** (TASK-030 to TASK-036; TASK-035/036 gated 2026-12-07 on QA round 3). M8's original five tasks were merged to `develop` `8195b27`; TASK-035/036 sit on the unmerged `feature/TASK-037-messenger-panel` stack. Milestone exit still pending **ARC-01** (`docs/system-architecture.md`; the ADRs now exist in `docs/technical-decisions.md`) and the device-only checks carried into TASK-021.

## M9 — Messenger Chat Panel (v1.6 scope)

- **Goal:** Rebuild the MOD-011 chat panel body as a messenger-style conversation view - persistent demo label header, 10-message bubble thread, compact contact strip and a **UI-only** composer - per approved requirements v1.6 and ADR-002.
- **Covers:** REQ-134, REQ-135, REQ-136, REQ-137, REQ-138; amends REQ-124, REQ-126, REQ-132, REQ-133 (extends REQ-125 routing, REQ-130 overlay accessibility, REQ-073 targets).
- **Dependencies:** M8 (chat launcher/panel shell, TASK-033/034) and **TASK-036 QA retest on v1.5** (the demo transcript and picker it delivers are re-presented, not rebuilt). Requirements v1.6 approved 2026-12-07; ADR-002 records the UI-only decision. No ARC-01 dependency to start; the MOD-011 section of `docs/system-architecture.md` is still owed.
- **Exit criteria:**
  - Header shows initials avatar, "TechWizi Team" and the **non-collapsible** "Example conversation - not live chat" label that stays visible while the thread scrolls (REQ-126/REQ-134).
  - Exactly 10 demo messages render as asymmetric bubbles (team left, visitor right) with static timestamps; 1000+ character messages wrap with zero horizontal overflow; the thread is one scroll container opening at the newest message (REQ-132/REQ-137).
  - Contact strip carries enquiry / email / call (plus WhatsApp only when D-09 is configured) at >= 44px targets with accessible names (REQ-125/REQ-136).
  - Composer is **disabled** with the persistent note, announces its state, never sends, never appends a bubble, never stores a draft; the attach control sits in the composer bar and still never transmits (REQ-135/REQ-133).
  - No presence fakes or delivery ticks; AA contrast on bubbles, timestamps and the demo label; reduced-motion and no-JS behaviour preserved (REQ-138, EC-29, EC-35).
  - 320/375/768/1440 verified, 0 console errors, 0 px overflow, `?v=` bumped, and QA decision `PASS` or `PASS WITH OBSERVATIONS` with no open Critical/High/Medium bug.
- **Status:** **Done - 5/5 tasks Completed** (QA `PASS WITH OBSERVATIONS` 2026-12-07 @ `6de36dc`; completion gate passed by the PM on 2026-12-07). All exit criteria verified: persistent header label, exactly 10 timestamped bubbles with newest-in-view, 44px contact strip (WhatsApp conditional), disabled composer with associated note, no presence fakes, AA contrast (min 4.52), reduced-motion and no-JS behaviour, 320/375/768/1440 with 0 overflow and 0 console errors, `?v=19` across 34 refs. **Not merged:** the branch stack awaits explicit user authorization. Device-only checks (safe area, on-screen keyboard, EC-32) remain with **TASK-021** and are not part of the M9 exit criteria.
