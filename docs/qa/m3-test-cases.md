# M3 Test Cases — Services (TASK-009, TASK-010)

Branch `feature/M3-services` @ `65aa142` · Chromium (Playwright) · 2026-12-06

| ID     | Task     | REQ/AC           | Type           | Steps                      | Expected result                                                                        | Automated test reference | Status   | Last run   |
| ------ | -------- | ---------------- | -------------- | -------------------------- | -------------------------------------------------------------------------------------- | ------------------------ | -------- | ---------- |
| TC-080 | TASK-009 | REQ-018 / AC-1   | Functional     | Load `services.html`       | All 5 services listed as cards                                                         | Playwright               | Pass     | 2026-12-06 |
| TC-081 | TASK-009 | REQ-019          | Accessibility  | Inspect card images        | Every card image has meaningful `alt`, `width`, `height`, `loading=lazy`               | Static grep              | Pass     | 2026-12-06 |
| TC-082 | TASK-009 | REQ-020          | Functional     | Inspect card text          | Each card has title + short description                                                | Playwright               | Pass     | 2026-12-06 |
| TC-083 | TASK-009 | REQ-021 / AC-2   | Functional     | Click first "View details" | Navigates to `services/web-development.html`, h1 = "Web Development"                   | Playwright               | Pass     | 2026-12-06 |
| TC-084 | TASK-009 | REQ-022          | Functional     | Inspect listing CTA        | Enquiry CTA links to `contact.html`                                                    | Playwright               | Pass     | 2026-12-06 |
| TC-085 | TASK-010 | REQ-023 / AC-1   | Functional     | Load 5 detail URLs         | h1 matches listing title for each service                                              | Playwright               | Pass     | 2026-12-06 |
| TC-086 | TASK-010 | REQ-024          | Accessibility  | Inspect featured image     | Featured image with `alt`, explicit dimensions, `loading=lazy`                         | Playwright               | Pass     | 2026-12-06 |
| TC-087 | TASK-010 | REQ-025          | Functional     | Inspect detail body        | Full description (2 paragraphs) rendered                                               | Playwright               | Pass     | 2026-12-06 |
| TC-088 | TASK-010 | REQ-026          | Functional     | Count feature cards        | 6 feature items per detail page                                                        | Playwright               | Pass     | 2026-12-06 |
| TC-089 | TASK-010 | REQ-027          | Functional     | Count benefits             | 4 benefit items per detail page                                                        | Playwright               | Pass     | 2026-12-06 |
| TC-090 | TASK-010 | REQ-028 / AC-2   | Functional     | Inspect related services   | 3 related service links (≥2 required), all resolve                                     | Playwright               | Pass     | 2026-12-06 |
| TC-091 | TASK-010 | REQ-029          | Functional     | Inspect enquiry button     | Primary button → `../contact.html`                                                     | Playwright               | Pass     | 2026-12-06 |
| TC-092 | TASK-010 | REQ-030 / AC-3   | SEO            | Inspect URLs               | Clean static paths `/services/<slug>.html`                                             | Playwright               | Pass     | 2026-12-06 |
| TC-093 | M3       | REQ-071/077      | Responsiveness | 320/375/768/1024/1440      | No horizontal scroll on all 6 M3 pages                                                 | Playwright               | Pass     | 2026-12-06 |
| TC-094 | M3       | REQ-050/051      | Accessibility  | Keyboard + mobile nav      | ArrowDown opens Services dropdown; drawer opens; `aria-current` correct                | Playwright               | Pass     | 2026-12-06 |
| TC-095 | M3       | REQ-113          | Functional     | Compare footers            | Footer identical across Home/About/Services/detail pages                               | Playwright               | Pass     | 2026-12-06 |
| TC-096 | M3       | BR-024 / REQ-116 | Observation    | Inspect content            | placehold.co imagery; `projects.html`/`testimonials.html`/`contact.html` not yet built | Observation              | Deferred | 2026-12-06 |

## Defect found and fixed during implementation

| ID      | Severity | Description                                                                                                                                                                                     | Fix                                                                                                                                                 | Status |
| ------- | -------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- | ------ |
| BUG-002 | Medium   | Gradient-hero `h1`/`h2` rendered in ink `#0f172a` on `#9a3412` (≈1.9:1 contrast, WCAG AA fail). `main.css` heading colour overrode `text-white`. Affects Home, About and all new service pages. | `main.css`: headings now `color: inherit`; cache-bust bumped to `v=6` on all pages. Re-verified all 8 pages compute `rgb(255,255,255)` for hero h1. | Closed |
