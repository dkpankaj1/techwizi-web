# M4 Test Cases — Projects (TASK-011, TASK-012)

Branch `feature/M4-projects` @ `8e1eb2a` · Chromium (Playwright) · 2026-12-06

| ID     | Task     | REQ/AC             | Type           | Steps                               | Expected result                                                                             | Automated test reference | Status   | Last run   |
| ------ | -------- | ------------------ | -------------- | ----------------------------------- | ------------------------------------------------------------------------------------------- | ------------------------ | -------- | ---------- |
| TC-100 | TASK-011 | REQ-031            | Accessibility  | Inspect card images                 | 5 project thumbnails with `alt`, explicit dimensions, `loading=lazy`                        | Playwright               | Pass     | 2026-12-06 |
| TC-101 | TASK-011 | REQ-032            | Functional     | Load `projects.html`                | 5 cards, each with title + short description                                                | Playwright               | Pass     | 2026-12-06 |
| TC-102 | TASK-011 | REQ-033            | Functional     | Inspect badges                      | Category badge on every card (5 distinct categories)                                        | Playwright               | Pass     | 2026-12-06 |
| TC-103 | TASK-011 | REQ-035 / AC-1     | Functional     | Click "Mobile Apps" filter          | Only "Field Service Mobile App" visible; URL unchanged (no reload)                          | Playwright               | Pass     | 2026-12-06 |
| TC-104 | TASK-011 | REQ-036 / AC-2     | Functional     | Click "All"                         | All 5 projects restored, status text back to "5 projects shown"                             | Playwright               | Pass     | 2026-12-06 |
| TC-105 | TASK-011 | REQ-036            | Accessibility  | Inspect active state                | Single button has `aria-pressed="true"`; `.filter-btn[aria-pressed]` styled                 | Playwright               | Pass     | 2026-12-06 |
| TC-106 | TASK-011 | AC-3               | Accessibility  | Keyboard only: Tab→ArrowRight→Enter | Focus moves between filters; filtered result applied                                        | Playwright               | Pass     | 2026-12-06 |
| TC-107 | TASK-011 | EC-10              | Functional     | Trigger empty result                | Empty state element toggles and offers "show all projects" reset                            | Static + Playwright      | Pass     | 2026-12-06 |
| TC-108 | TASK-011 | REQ-034 / AC-2     | Functional     | Click "View details"                | Opens `projects/project-one.html`, h1 = "Fintech Analytics Platform"                        | Playwright               | Pass     | 2026-12-06 |
| TC-109 | TASK-012 | REQ-037 / AC-1     | Functional     | Load 5 detail URLs                  | h1 matches listing title on all 5 pages                                                     | Playwright               | Pass     | 2026-12-06 |
| TC-110 | TASK-012 | REQ-038            | Functional     | Inspect detail body                 | Full description (2 paragraphs) plus category context                                       | Playwright               | Pass     | 2026-12-06 |
| TC-111 | TASK-012 | REQ-039            | Accessibility  | Inspect gallery                     | 3 gallery images per page, all with non-empty `alt` and dimensions                          | Playwright               | Pass     | 2026-12-06 |
| TC-112 | TASK-012 | REQ-040            | Functional     | Inspect meta block                  | Category shown on every detail page                                                         | Playwright               | Pass     | 2026-12-06 |
| TC-113 | TASK-012 | REQ-041/042 / AC-3 | Functional     | Inspect project-five                | Client + date absent without layout breakage (optional blocks omitted)                      | Playwright               | Pass     | 2026-12-06 |
| TC-114 | TASK-012 | REQ-043 / AC-2     | Security       | Inspect external link               | `target="_blank"` with `rel="noopener noreferrer"`                                          | Playwright               | Pass     | 2026-12-06 |
| TC-115 | TASK-012 | REQ-044 / AC-2     | Functional     | Count related projects              | 3 related project links per page (≥2 required), all resolve                                 | Playwright               | Pass     | 2026-12-06 |
| TC-116 | M4       | REQ-071/077        | Responsiveness | 320/375/768/1024/1440               | No horizontal scroll on listing or any detail page                                          | Playwright               | Pass     | 2026-12-06 |
| TC-117 | M4       | REQ-050/051        | Accessibility  | Desktop nav + drawer                | Projects active in nav, drawer and bottom nav; drawer opens on mobile                       | Playwright               | Pass     | 2026-12-06 |
| TC-118 | M4       | REQ-113            | Functional     | Compare footers                     | Footer identical to Home; Home project links now resolve                                    | Playwright               | Pass     | 2026-12-06 |
| TC-119 | M4       | REQ-119            | Regression     | Navigate all pages                  | No console errors on listing or detail pages                                                | Playwright               | Pass     | 2026-12-06 |
| TC-120 | M4       | BR-024 / REQ-116   | Observation    | Inspect content                     | placehold.co imagery pending real assets; `testimonials.html`/`contact.html` still to build | Observation              | Deferred | 2026-12-06 |

## Verification round 2 - independent QA pass @ workspace state (`8e1eb2a` + uncommitted formatter changes), 2026-12-06

| ID | Task | REQ/AC | Type | Steps | Expected result | Method | Status | Last run |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| TC-121 | TASK-011 | REQ-035 | Functional | Click each of the 5 category buttons | Each shows exactly its own project, aria-pressed follows, URL unchanged | Playwright | Pass | 2026-12-06 |
| TC-122 | TASK-011 | EC-10 | Functional | Trigger empty state, click reset | 5 cards restored, "All" pressed, status reset, focus returns to "All" | Playwright | Pass | 2026-12-06 |
| TC-123 | TASK-011 | AC-3 | Accessibility | Home / End / Arrow keys on filters | Focus jumps correctly across all 6 filter buttons | Playwright | Pass | 2026-12-06 |
| TC-124 | TASK-012 | REQ-037/038/040 | Functional | Compare all 5 details to listing | Titles and category badges match listing cards one-for-one | Playwright | Pass | 2026-12-06 |
| TC-125 | M4 | REQ-119 | Link integrity | Crawl every internal href on 11 pages | 629 links checked; only contact.html, testimonials.html, favicon.ico unresolved (outside M4 scope) | PowerShell path resolution | Pass | 2026-12-06 |
| TC-126 | M4 | - | Security | Static scan of M4 JS/markup | No innerHTML, eval, document.write or inline on*= handlers | Static grep | Pass | 2026-12-06 |
| TC-127 | M1-M3 | REQ-119 | Regression | Re-check Home/About/Services/service detail | Single h1 each, hero h1 white (rgb(255,255,255)), no horizontal scroll | Playwright | Pass | 2026-12-06 |
| TC-128 | M4 | - | Observation | git status on branch | Uncommitted Prettier-style reformatting of 7 files - must be committed before merge (BUG-003) | Git | Fail | 2026-12-06 |
| TC-129 | Across | REQ-087 | Observation | Inspect favicon reference | favicon.ico referenced by every page but file absent (pre-existing, TASK-017 scope) | Filesystem | Observation | - |

