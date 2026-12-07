# M5 Test Cases — Testimonials, Contact, Enquiry Form, Contact Config

Branch `feature/M5-testimonials-contact` @ `c87a4f4` · Chromium (Playwright) · 2026-12-06

| ID     | Task     | REQ/AC                | Type           | Steps                                        | Expected result                                                               | Reference   | Status      | Last run   |
| ------ | -------- | --------------------- | -------------- | -------------------------------------------- | ----------------------------------------------------------------------------- | ----------- | ----------- | ---------- |
| TC-130 | TASK-013 | REQ-045               | Functional     | Load `testimonials.html`                     | 10 entries with client name, designation and company                          | Playwright  | Pass        | 2026-12-06 |
| TC-131 | TASK-013 | REQ-046               | Accessibility  | Inspect testimonial media                    | Photos have descriptive `alt`; one entry omits photo/rating without breaking  | Playwright  | Pass        | 2026-12-06 |
| TC-132 | TASK-013 | REQ-047               | Functional     | Inspect quotes and ratings                   | Quotes render; star rating shown where provided (4★ and 5★ variants)          | Playwright  | Pass        | 2026-12-06 |
| TC-133 | TASK-013 | REQ-048/049 / AC-1    | Responsiveness | 375 / 768 / 1280                             | 1 card mobile, 2 cards tablet, 3 cards desktop (measured per view)            | Playwright  | Pass        | 2026-12-06 |
| TC-134 | TASK-013 | REQ-049               | Functional     | Prev/next + 5 next clicks                    | Group counter advances 1→4, prev disabled at start, next disabled at end      | Playwright  | Pass        | 2026-12-06 |
| TC-135 | TASK-013 | REQ-049               | Functional     | Click pagination dots                        | Dot click jumps to its group; `aria-current` follows the active dot           | Playwright  | Pass        | 2026-12-06 |
| TC-136 | TASK-013 | REQ-049 / AC-2        | Accessibility  | Focus carousel, Home / → / End               | Keyboard moves between groups; focus ring visible on the region               | Playwright  | Pass        | 2026-12-06 |
| TC-137 | TASK-013 | REQ-049 / AC-3        | Accessibility  | Emulate `prefers-reduced-motion`             | Auto-slide disabled (status unchanged after 7 s); default run auto-advanced   | Playwright  | Pass        | 2026-12-06 |
| TC-138 | TASK-013 | REQ-049               | Functional     | Inspect track CSS                            | `overflow-x:auto` + `scroll-snap-type: x mandatory` gives native touch swipe  | Static      | Pass        | 2026-12-06 |
| TC-139 | TASK-014 | REQ-058 / AC-1        | Functional     | Inspect contact details block                | Address, `tel:` and `mailto:` links rendered from config, tappable size       | Playwright  | Pass        | 2026-12-06 |
| TC-140 | TASK-014 | REQ-059 / AC-2, EC-16 | Security       | Inspect Get Directions                       | Google Maps directions URL, `target="_blank"`, `rel="noopener noreferrer"`    | Playwright  | Pass        | 2026-12-06 |
| TC-141 | TASK-014 | REQ-060/061           | Functional     | Inspect hours and socials                    | Opening hours displayed; 3 social links safe and labelled                     | Playwright  | Pass        | 2026-12-06 |
| TC-142 | TASK-014 | REQ-062               | Functional     | Inspect form embed                           | Enquiry form present on the page with 6 fields                                | Playwright  | Pass        | 2026-12-06 |
| TC-143 | TASK-015 | REQ-050               | Functional     | Inspect field set                            | Name, email, phone, service, subject, message; no attachment control          | Playwright  | Pass        | 2026-12-06 |
| TC-144 | TASK-015 | REQ-051/055 / AC-1    | Functional     | Submit empty form                            | Blocked; 4 inline errors, focusable summary with 4 numbered links             | Playwright  | Pass        | 2026-12-06 |
| TC-145 | TASK-015 | REQ-052/AC-2, EC-04   | Functional     | Submit `not-an-email`                        | Inline "Please enter a valid email address" error                             | Playwright  | Pass        | 2026-12-06 |
| TC-146 | TASK-015 | REQ-053/AC-2, EC-03   | Functional     | Submit `abc` then 6-digit phone              | Character-set error, then "7 to 15 digits"; `(+1) 555-010-2030` accepted      | Playwright  | Pass        | 2026-12-06 |
| TC-147 | TASK-015 | REQ-054               | Accessibility  | Inspect error wiring                         | `aria-invalid="true"` + `aria-describedby` points at error (and hint) ids     | Playwright  | Pass        | 2026-12-06 |
| TC-148 | TASK-015 | REQ-055 / AC-3        | Functional     | Submit valid data                            | Success panel shown, summary hidden, form reset, focus moved to success       | Playwright  | Pass        | 2026-12-06 |
| TC-149 | TASK-015 | REQ-056/AC-4, REQ-103 | Security       | Inspect storage after submit                 | `localStorage.length === 0` and `sessionStorage.length === 0`                 | Playwright  | Pass        | 2026-12-06 |
| TC-150 | TASK-015 | REQ-057               | Functional     | Inspect notice                               | Static-phase notice states nothing is sent or stored                          | Playwright  | Pass        | 2026-12-06 |
| TC-151 | TASK-015 | EC-02                 | Boundary       | 1-char name / 6-digit phone / 9-char message | Rejected; 2 chars / 7 digits / 10 chars accepted                              | Playwright  | Pass        | 2026-12-06 |
| TC-152 | TASK-016 | REQ-117/AC-1          | Functional     | Change value in `site-config.js`             | Footer and Contact page render the new value with no other edits              | Playwright  | Pass        | 2026-12-06 |
| TC-153 | TASK-016 | REQ-117/AC-2          | Code review    | Grep markup for NAP/email/socials            | No hard-coded contact data in HTML; all values come from the config           | Static grep | Pass        | 2026-12-06 |
| TC-154 | M5       | REQ-071/077           | Responsiveness | 320 and 1440, all 16 pages                   | 0 px horizontal overflow everywhere                                           | Playwright  | Pass        | 2026-12-06 |
| TC-155 | M5       | REQ-113               | Functional     | Compare footers across pages                 | Footer contact block identical on all 16 pages after hydration                | Playwright  | Pass        | 2026-12-06 |
| TC-156 | M5       | REQ-119               | Regression     | Navigate all 16 pages                        | Single h1 per page, unique titles, 0 console errors                           | Playwright  | Pass        | 2026-12-06 |
| TC-157 | M5       | REQ-119               | Link integrity | Crawl hrefs on 16 pages                      | 903 links checked; only `favicon.ico` unresolved (TASK-017)                   | PowerShell  | Pass        | 2026-12-06 |
| TC-158 | M5       | BR-024 / REQ-116      | Observation    | Inspect content                              | placehold.co imagery and placeholder NAP pending TASK-022 / OQ-05             | Observation | —           | 2026-12-06 |
| TC-159 | M5       | ADR-008 vs REQ-117    | Observation    | Disable JS, load any page                    | Footer NAP/phone/email/socials are empty without JavaScript (config-hydrated) | Manual      | Observation | —          |

## Verification round 2 - independent QA pass @ `393f812` (clean working tree), 2026-12-06

| ID | Task | REQ/AC | Type | Steps | Expected result | Method | Status | Last run |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| TC-160 | TASK-013 | REQ-049 | Functional | Load carousel at 1280 | 3 cards per view, 4 groups, prev disabled, next enabled at start | Playwright | Pass | 2026-12-06 |
| TC-161 | TASK-013 | REQ-049 | Functional | Click next until disabled | Groups advance 1->4; last slide fully inside track (scrollLeft 2858 = maxScroll) | Playwright | Pass | 2026-12-06 |
| TC-162 | TASK-013 | REQ-049 | Accessibility | Focus carousel, Home / ArrowRight / End | Focus moves the track; status follows (1 -> 2 -> 4) | Playwright | Pass | 2026-12-06 |
| TC-163 | TASK-013 | REQ-049 | Accessibility | Inspect dots | 4 dots, one aria-current=true, each with "Go to slide group N" label | Playwright | Pass | 2026-12-06 |
| TC-164 | TASK-013 | AC-3 | Accessibility | Default run 6.8 s vs reduced-motion run 7 s | Default auto-advances 1->2; reduced-motion stays on group 1 | Playwright | Pass | 2026-12-06 |
| TC-165 | TASK-014 | REQ-058/060 | Functional | Inspect contact block | Address, phone, email and hours hydrated from config | Playwright | Pass | 2026-12-06 |
| TC-166 | TASK-014 | REQ-059/AC-2 | Security | Inspect Get Directions + socials | Maps URL with target=_blank rel=noopener noreferrer; 3 socials same | Playwright | Pass | 2026-12-06 |
| TC-167 | TASK-015 | AC-1 | Functional | Submit empty form | Summary focused with 4 links; 4 inline errors; 4 aria-invalid; no success | Playwright | Pass | 2026-12-06 |
| TC-168 | TASK-015 | AC-2 | Functional | Bad email, bad phone charset, 6-digit phone, 1-char name | Correct message per field, submit blocked | Playwright | Pass | 2026-12-06 |
| TC-169 | TASK-015 | AC-3 | Functional | Submit fully valid data | Success panel shown and focused, summary hidden, form reset | Playwright | Pass | 2026-12-06 |
| TC-170 | TASK-015 | AC-4 | Security | Probe storage after submit | localStorage 0 / sessionStorage 0 | Playwright | Pass | 2026-12-06 |
| TC-171 | TASK-015 | REQ-054 | Accessibility | Inspect aria-describedby | Points at error ids (and hint ids for phone/message) | Playwright | Pass | 2026-12-06 |
| TC-172 | TASK-016 | AC-1 | Functional | Override window.wiziConfig before hydration (no HTML edits) | Contact page, Home footer + CTA and nested footers all show the new values | Playwright + addInitScript | Pass | 2026-12-06 |
| TC-173 | TASK-016 | AC-2 | Code review | Grep for contact literals in markup | NONE - config is the only source | Grep | Pass | 2026-12-06 |
| TC-174 | M5 | Regression | Functional | 16 pages x 320/768/1440 | Single h1, 0 px overflow, 0 console errors, identical footer phone | Playwright | Pass | 2026-12-06 |
| TC-175 | M5 | REQ-119 | Link integrity | Crawl real href attributes | 903 links, only favicon.ico unresolved (TASK-017) | PowerShell | Pass | 2026-12-06 |

