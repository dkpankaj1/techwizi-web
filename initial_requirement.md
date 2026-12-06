# Software Requirements Specification (SRS)

## Static Business Portfolio Website

| Field          | Value                                                                   |
| -------------- | ----------------------------------------------------------------------- |
| Document Title | Software Requirements Specification – Static Business Portfolio Website |
| Document ID    | SRS-BPW-001                                                             |
| Version        | 1.0 (Draft)                                                             |
| Prepared By    | System Analyst                                                          |
| Prepared For   | Client / Frontend Development Team                                      |
| Date           | 2026-12-06                                                              |
| Status         | For Review & Approval                                                   |
| Source Input   | `referance.md` (Initial Project Requirements)                           |

---

## 1. Introduction

### 1.1 Purpose

This document specifies the complete functional and non-functional requirements for a **static business portfolio website** built with HTML5, CSS3 and Vanilla JavaScript. It translates the business requirements captured in `referance.md` into a structured, verifiable specification that the frontend team can implement and the QA team can test against.

### 1.2 Intended Audience

- **Client / Business Owner** – validates business goals and scope.
- **Frontend Developer** – implements pages, components and interactions.
- **UI/UX Designer** – designs responsive layouts and visual system.
- **QA / Tester** – derives test cases from acceptance criteria.
- **Future Backend Developer** – understands the data contracts to enable later integration.

### 1.3 Scope (Current Phase)

Deliver a **deployment-ready static website** covering the business profile: home, about, services, projects, testimonials, contact and enquiry. No backend, database, admin panel, authentication, CMS or server-side enquiry processing is included in this phase.

### 1.4 Definitions & Abbreviations

| Term                | Meaning                                                               |
| ------------------- | --------------------------------------------------------------------- |
| SRS                 | Software Requirements Specification                                   |
| FR                  | Functional Requirement                                                |
| NFR                 | Non-Functional Requirement                                            |
| CTA                 | Call To Action                                                        |
| SPA-like / App-like | UI that behaves like a native mobile app (drawers, bottom nav, cards) |
| Static              | No server-side runtime; content hard-coded per page                   |
| SEO                 | Search Engine Optimization                                            |
| WCAG                | Web Content Accessibility Guidelines                                  |
| LCP / CLS           | Largest Contentful Paint / Cumulative Layout Shift (Core Web Vitals)  |

---

## 2. Business Context

### 2.1 Business Objectives

1. Establish a professional online presence for the client's business.
2. Showcase services, projects and expertise to build customer trust.
3. Generate qualified service enquiries via enquiry forms.
4. Improve discoverability through search engines (SEO).
5. Provide a strong mobile experience that feels like an app, not a shrunken desktop site.

### 2.2 Success Metrics (KPIs)

| ID     | Metric                                              | Target                                      |
| ------ | --------------------------------------------------- | ------------------------------------------- |
| KPI-01 | Mobile Lighthouse Performance score                 | >= 90                                       |
| KPI-02 | Mobile Lighthouse Accessibility score               | >= 90                                       |
| KPI-03 | Mobile Lighthouse SEO score                         | >= 95                                       |
| KPI-04 | LCP (Core Web Vital)                                | <= 2.5 s on 4G                              |
| KPI-05 | Page weight (above-the-fold)                        | Minimized; images optimized (WebP/AVIF)     |
| KPI-06 | Enquiry form submission success (client validation) | 100% valid-input pass rate                  |
| KPI-07 | Responsive correctness                              | No horizontal scroll on 320px–1920px widths |

### 2.3 Stakeholders & User Personas

| ID     | Stakeholder / Persona          | Needs                                                     |
| ------ | ------------------------------ | --------------------------------------------------------- |
| STK-01 | Business Owner                 | Professional branding, lead capture, easy content updates |
| STK-02 | Prospective Customer (Desktop) | Full information, easy navigation, trust signals          |
| STK-03 | Prospective Customer (Mobile)  | Fast, app-like browsing, one-tap enquiry/contact          |
| STK-04 | QA Team                        | Clear, testable acceptance criteria                       |
| STK-05 | Future Backend Developer       | Stable data contracts and page contracts                  |

---

## 3. Scope Boundary

### 3.1 In Scope

- Static pages: Home, About, Services (list + detail), Projects (list + detail), Testimonials, Contact, 404.
- Responsive UI for desktop, tablet and mobile (mobile-first).
- Vanilla JS interactions: navigation, mobile drawer, portfolio filtering, testimonial slider, form validation.
- SEO assets: meta tags, Open Graph, canonical, sitemap, robots.txt, favicon, semantic HTML.
- Organized folder structure and reusable header/footer patterns.

### 3.2 Out of Scope (Current Phase)

Laravel/FlightPHP or any backend framework; MySQL or any database; admin panel; authentication/login; dynamic content management; server-side enquiry processing; file uploads; CRM integration; online payments; customer registration; booking system; blog management. These are candidates for a future phase (see Section 12).

---

## 4. Functional Requirements

> **Priority key:** M = Must have, S = Should have, C = Could have.
> Every FR includes acceptance criteria (AC) for traceability and testing.

### 4.1 Home Page (FR-01)

| ID       | Requirement                                                    | Priority | Acceptance Criteria                                                      |
| -------- | -------------------------------------------------------------- | -------- | ------------------------------------------------------------------------ |
| FR-01.1  | Hero/banner section with headline, subtext and primary CTA     | M        | Hero renders above the fold on all devices; CTA links to enquiry/contact |
| FR-01.2  | Business introduction & company overview section               | M        | Section present with semantic headings, consistent branding              |
| FR-01.3  | Featured services (cards linking to service details)           | M        | Shows >= 3 services; each card links to its detail page                  |
| FR-01.4  | Featured projects/portfolio (cards linking to project details) | M        | Shows >= 3 projects; each links to its detail page                       |
| FR-01.5  | "Why Choose Us" / value propositions                           | M        | Section with >= 3 value points and icons                                 |
| FR-01.6  | Business achievements / statistics counter                     | S        | Counters animate on scroll (respect reduced-motion)                      |
| FR-01.7  | Client testimonials section                                    | M        | Shows >= 3 testimonials; responsive cards or carousel                    |
| FR-01.8  | Call-to-action sections (enquiry/contact)                      | M        | CTAs present and functionally link to enquiry/contact                    |
| FR-01.9  | Contact information & social media links                       | M        | Phone, email, address, social links present and correct                  |
| FR-01.10 | Professional footer                                            | M        | Footer with nav links, contact info, social links, copyright             |

### 4.2 About Us (FR-02)

| ID      | Requirement                  | Priority | Acceptance Criteria                      |
| ------- | ---------------------------- | -------- | ---------------------------------------- |
| FR-02.1 | Business introduction        | M        | Intro content rendered                   |
| FR-02.2 | Company history & background | M        | History/background section rendered      |
| FR-02.3 | Mission and vision           | M        | Mission and vision clearly stated        |
| FR-02.4 | Core values                  | M        | >= 3 core values displayed               |
| FR-02.5 | Business achievements        | S        | Achievements/milestones displayed        |
| FR-02.6 | Team information (optional)  | C        | Team section present if content provided |
| FR-02.7 | Company images (optional)    | C        | Images optimized, with alt text          |

### 4.3 Services (FR-03)

**Service Listing (`services.html`)**
| ID | Requirement | Priority | Acceptance Criteria |
| --- | --- | --- | --- |
| FR-03.1 | Display all services | M | All configured services appear as cards |
| FR-03.2 | Service thumbnail/image | M | Each card has an image with alt text |
| FR-03.3 | Service title + short description | M | Title and short description shown per card |
| FR-03.4 | "View Details" button per service | M | Button navigates to the correct detail page |
| FR-03.5 | Enquiry CTA section | M | CTA links to enquiry form |

**Service Detail (`services/service-*.html`)**
| ID | Requirement | Priority | Acceptance Criteria |
| --- | --- | --- | --- |
| FR-03.6 | Service title | M | Title matches listing entry |
| FR-03.7 | Featured image | M | Hero/featured image with alt text |
| FR-03.8 | Detailed description | M | Full description rendered |
| FR-03.9 | Service features | M | Feature list rendered |
| FR-03.10 | Benefits | M | Benefits list rendered |
| FR-03.11 | Related services | S | Links to >= 2 related services |
| FR-03.12 | Enquiry button | M | Button links to enquiry form |
| FR-03.13 | SEO-friendly URL | M | Detail page path is clean/static (e.g., `/services/web-development.html`) |

### 4.4 Projects / Portfolio (FR-04)

**Project Listing (`projects.html`)**
| ID | Requirement | Priority | Acceptance Criteria |
| --- | --- | --- | --- |
| FR-04.1 | Project thumbnails | M | Each card has an image with alt text |
| FR-04.2 | Project title + short description | M | Title/description per card |
| FR-04.3 | Project category label | M | Category shown on card |
| FR-04.4 | "View Details" button | M | Navigates to correct project detail page |
| FR-04.5 | Category-based filtering (JS) | M | Clicking a category filters cards client-side without reload |
| FR-04.6 | Active filter state + "All" option | M | Active category visually indicated; "All" restores full list |

**Project Detail (`projects/project-*.html`)**
| ID | Requirement | Priority | Acceptance Criteria |
| --- | --- | --- | --- |
| FR-04.7 | Project title | M | Title matches listing entry |
| FR-04.8 | Project description | M | Full description rendered |
| FR-04.9 | Project images/gallery | M | Gallery renders; optimized images with alt text |
| FR-04.10 | Project category | M | Category displayed |
| FR-04.11 | Client information (optional) | C | Shown if provided |
| FR-04.12 | Completion date (optional) | C | Shown if provided |
| FR-04.13 | Project URL (optional) | C | External link with `rel="noopener noreferrer"` if provided |
| FR-04.14 | Related projects | S | Links to >= 2 related projects |

### 4.5 Testimonials (FR-05)

| ID      | Requirement                            | Priority | Acceptance Criteria                                  |
| ------- | -------------------------------------- | -------- | ---------------------------------------------------- |
| FR-05.1 | Client name                            | M        | Displayed per testimonial                            |
| FR-05.2 | Client designation                     | M        | Displayed per testimonial                            |
| FR-05.3 | Company name (optional)                | C        | Displayed if provided                                |
| FR-05.4 | Client photo / company logo (optional) | C        | Displayed if provided; alt text set                  |
| FR-05.5 | Testimonial text                       | M        | Displayed per testimonial                            |
| FR-05.6 | Star rating (optional)                 | C        | Rating displayed if provided                         |
| FR-05.7 | Responsive testimonial cards           | M        | Cards adapt across breakpoints                       |
| FR-05.8 | Carousel/slider (optional, JS)         | C        | Works with keyboard + touch; respects reduced-motion |

### 4.6 Service Enquiry / Request (FR-06)

| Field        | Required      | Validation Rule                                                   |
| ------------ | ------------- | ----------------------------------------------------------------- |
| Full Name    | Yes           | Non-empty; 2–100 chars; letters/spaces (allow common punctuation) |
| Email        | Yes           | Valid email format (RFC-style pattern); <= 254 chars              |
| Phone Number | Yes           | Digits with optional `+`, spaces, `-`, `()`; 7–15 digits          |
| Service      | No            | Must match one of the offered services (select)                   |
| Subject      | Yes           | Non-empty; 3–150 chars                                            |
| Message      | Yes           | Non-empty; 10–2000 chars                                          |
| Attachment   | Not supported | UI must clearly indicate uploads are not available this phase     |

| ID      | Requirement                       | Priority | Acceptance Criteria                                                                           |
| ------- | --------------------------------- | -------- | --------------------------------------------------------------------------------------------- |
| FR-06.1 | Enquiry form with defined fields  | M        | All fields render; attachment not offered/disabled                                            |
| FR-06.2 | Client-side required validation   | M        | Empty required fields block submit and show messages                                          |
| FR-06.3 | Email format validation           | M        | Invalid email shows inline error                                                              |
| FR-06.4 | Phone number validation           | M        | Invalid phone shows inline error                                                              |
| FR-06.5 | Inline validation messages        | M        | Errors appear next to the field; accessible (`aria-describedby`)                              |
| FR-06.6 | Success/error feedback            | M        | On valid submit, show success message (static/no send notice); on invalid, show error summary |
| FR-06.7 | No sensitive data in localStorage | M        | No enquiry payload persisted to localStorage/sessionStorage                                   |
| FR-06.8 | Backend-less transparency         | M        | Page states that enquiries are not transmitted in this static phase                           |

### 4.7 Contact Us (FR-07)

| ID      | Requirement                  | Priority | Acceptance Criteria                       |
| ------- | ---------------------------- | -------- | ----------------------------------------- |
| FR-07.1 | Business address             | M        | Displayed                                 |
| FR-07.2 | Contact phone                | M        | Displayed; tappable `tel:` link on mobile |
| FR-07.3 | Business email               | M        | Displayed; `mailto:` link                 |
| FR-07.4 | Google Maps embed (optional) | C        | Embed loads lazily; does not block page   |
| FR-07.5 | Working hours (optional)     | C        | Displayed if provided                     |
| FR-07.6 | Social media links           | M        | Correct links; open safely                |
| FR-07.7 | Contact enquiry form         | M        | Same form behavior as FR-06               |

### 4.8 Navigation (FR-08)

| ID      | Requirement                                                         | Priority | Acceptance Criteria                                      |
| ------- | ------------------------------------------------------------------- | -------- | -------------------------------------------------------- |
| FR-08.1 | Primary nav: Home, About, Services, Projects, Testimonials, Contact | M        | All items present on every page                          |
| FR-08.2 | Desktop menu                                                        | M        | Horizontal menu visible >= lg breakpoint                 |
| FR-08.3 | Dropdown support (where required)                                   | S        | Services/Projects dropdowns work with keyboard           |
| FR-08.4 | Mobile drawer / hamburger                                           | M        | Toggle opens/closes drawer; focus trapped; ESC closes    |
| FR-08.5 | Active navigation state                                             | M        | Current page highlighted                                 |
| FR-08.6 | Smooth scrolling                                                    | S        | In-page anchors scroll smoothly (respect reduced-motion) |
| FR-08.7 | Responsive nav behavior                                             | M        | Nav adapts across breakpoints; no overflow               |

### 4.9 404 / Error Page (FR-09)

| ID      | Requirement           | Priority | Acceptance Criteria                |
| ------- | --------------------- | -------- | ---------------------------------- |
| FR-09.1 | Professional 404 page | S        | Branded 404 with link back to home |

---

## 5. Non-Functional Requirements

### 5.1 Responsive & Device UI/UX

| ID     | Requirement                                      | Priority | Acceptance Criteria                                     |
| ------ | ------------------------------------------------ | -------- | ------------------------------------------------------- |
| NFR-01 | Mobile-first responsive layout                   | M        | Renders correctly 320px–1920px; no horizontal scroll    |
| NFR-02 | Desktop UI: spacious, multi-column, professional | M        | Grid layouts, large hero, full nav, rich footer         |
| NFR-03 | Mobile UI: app-like experience                   | M        | Compact nav/drawer, card layouts, touch targets >= 44px |
| NFR-04 | Bottom navigation (where appropriate)            | C        | Quick access to key actions on mobile                   |
| NFR-05 | Tablet UI: adaptive grids, portrait + landscape  | M        | Layouts optimize at tablet breakpoints/orientations     |
| NFR-06 | Touch-friendly controls                          | M        | Buttons/links meet min touch size and spacing           |
| NFR-07 | No unnecessary horizontal scrolling              | M        | Verified at all breakpoints                             |
| NFR-08 | Smooth transitions/interactions                  | S        | Animations subtle; respect `prefers-reduced-motion`     |

### 5.2 Performance

| ID     | Requirement                        | Priority | Acceptance Criteria                                      |
| ------ | ---------------------------------- | -------- | -------------------------------------------------------- |
| NFR-09 | Lightweight pages; minimal JS      | M        | No heavy frameworks; JS is module-scoped and minimal     |
| NFR-10 | Optimized images (WebP/AVIF)       | M        | Images served in modern formats with fallbacks           |
| NFR-11 | Lazy-load below-the-fold images    | M        | `loading="lazy"` on non-critical images                  |
| NFR-12 | Minimize CSS/JS for production     | S        | Minified production assets                               |
| NFR-13 | Reduce layout shifts               | M        | Explicit image dimensions; CLS minimized                 |
| NFR-14 | Fast mobile loading                | M        | Meets KPI-01/KPI-04 targets                              |
| NFR-15 | Avoid unnecessary third-party libs | M        | Only essential dependencies (Tailwind CSS, icons, fonts) |

### 5.3 SEO (FR-10)

| ID     | Requirement                    | Priority | Acceptance Criteria                                           |
| ------ | ------------------------------ | -------- | ------------------------------------------------------------- |
| NFR-16 | Unique page `<title>` per page | M        | Every page has a unique, descriptive title                    |
| NFR-17 | Meta description per page      | M        | Every page has a unique meta description                      |
| NFR-18 | Semantic HTML5 structure       | M        | Uses `header/nav/main/section/article/footer`                 |
| NFR-19 | SEO-friendly static URLs       | M        | Clean file-based paths; no query-string page routing          |
| NFR-20 | Proper heading hierarchy       | M        | Single `h1`; logical `h2`–`h6` order                          |
| NFR-21 | Image alt attributes           | M        | All meaningful images have descriptive alt                    |
| NFR-22 | Open Graph metadata            | M        | `og:title`, `og:description`, `og:image`, `og:url`, `og:type` |
| NFR-23 | Favicon                        | M        | `favicon.ico` referenced site-wide                            |
| NFR-24 | `robots.txt`                   | M        | Present at site root; allows crawling                         |
| NFR-25 | XML sitemap                    | M        | `sitemap.xml` lists all public pages                          |
| NFR-26 | Canonical URLs                 | S        | Each page declares `<link rel="canonical">`                   |

### 5.4 Accessibility

| ID     | Requirement                   | Priority | Acceptance Criteria                                        |
| ------ | ----------------------------- | -------- | ---------------------------------------------------------- |
| NFR-27 | Accessible contrast (WCAG AA) | M        | Text/background contrast >= 4.5:1 (normal text)            |
| NFR-28 | Keyboard navigable            | M        | All interactive elements reachable/operable via keyboard   |
| NFR-29 | Focus visibility              | M        | Visible focus indicators                                   |
| NFR-30 | ARIA for dynamic UI           | M        | Drawer, carousel, validation announce states appropriately |
| NFR-31 | Readable typography & spacing | M        | Base font >= 16px; comfortable line-height                 |

### 5.5 Security & Validation

| ID     | Requirement                                           | Priority | Acceptance Criteria                                      |
| ------ | ----------------------------------------------------- | -------- | -------------------------------------------------------- |
| NFR-32 | Client-side validation only (no server trust assumed) | M        | Validation implemented in JS; documented as non-security |
| NFR-33 | No sensitive data in localStorage                     | M        | Verified via code review                                 |
| NFR-34 | No exposed API keys/credentials in JS                 | M        | Verified via code review/scan                            |
| NFR-35 | HTTPS on deployment                                   | M        | Deployment uses HTTPS                                    |
| NFR-36 | Trusted external resources                            | M        | Only reputable CDNs/font sources                         |
| NFR-37 | Safe external links                                   | M        | `target="_blank"` links use `rel="noopener noreferrer"`  |

### 5.6 Compatibility

| ID     | Requirement           | Priority | Acceptance Criteria                                     |
| ------ | --------------------- | -------- | ------------------------------------------------------- |
| NFR-38 | Cross-browser support | M        | Latest Chrome, Edge, Firefox, Safari (desktop + mobile) |
| NFR-39 | Graceful degradation  | S        | Usable with JS disabled for core reading content        |

---

## 6. Site Map & Page Inventory

```
/  (index.html)
├── about.html
├── services.html
│   ├── services/service-one.html
│   ├── services/service-two.html
│   └── services/service-three.html
├── projects.html
│   ├── projects/project-one.html
│   ├── projects/project-two.html
│   └── projects/project-three.html
├── testimonials.html
├── contact.html
├── 404.html
├── robots.txt
├── sitemap.xml
└── favicon.ico
```

| Page           | File                      | Primary FRs      |
| -------------- | ------------------------- | ---------------- |
| Home           | `index.html`              | FR-01, FR-08     |
| About          | `about.html`              | FR-02            |
| Services List  | `services.html`           | FR-03.1–FR-03.5  |
| Service Detail | `services/service-*.html` | FR-03.6–FR-03.13 |
| Projects List  | `projects.html`           | FR-04.1–FR-04.6  |
| Project Detail | `projects/project-*.html` | FR-04.7–FR-04.14 |
| Testimonials   | `testimonials.html`       | FR-05            |
| Contact        | `contact.html`            | FR-06, FR-07     |
| 404            | `404.html`                | FR-09            |

---

## 7. Data Model (Static Content Contracts)

> These contracts describe the shape of static content so a future backend can integrate without redesign.

### 7.1 Service

```json
{
  "id": "string",
  "slug": "string",
  "title": "string",
  "shortDescription": "string",
  "longDescription": "string",
  "image": "string (path)",
  "features": ["string"],
  "benefits": ["string"],
  "relatedServiceIds": ["string"]
}
```

### 7.2 Project

```json
{
  "id": "string",
  "slug": "string",
  "title": "string",
  "shortDescription": "string",
  "description": "string",
  "category": "string",
  "images": ["string (path)"],
  "client": "string (optional)",
  "completionDate": "date (optional)",
  "url": "string (optional)",
  "relatedProjectIds": ["string"]
}
```

### 7.3 Testimonial

```json
{
  "id": "string",
  "clientName": "string",
  "designation": "string",
  "company": "string (optional)",
  "photo": "string (optional)",
  "quote": "string",
  "rating": "number (optional, 1-5)"
}
```

### 7.4 Enquiry (client-side only this phase)

```json
{
  "fullName": "string",
  "email": "string",
  "phone": "string",
  "service": "string (optional)",
  "subject": "string",
  "message": "string"
}
```

---

## 8. UI/UX Design Requirements (NFR-40+)

| ID     | Requirement                                                                                                                                                                 |
| ------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| NFR-40 | Consistent branding & visual identity across pages                                                                                                                          |
| NFR-41 | Modern color palette with accessible contrast (see §8.1)                                                                                                                    |
| NFR-42 | Professional typography (Google Fonts)                                                                                                                                      |
| NFR-43 | Reusable header and footer components                                                                                                                                       |
| NFR-44 | Consistent buttons, cards, form elements                                                                                                                                    |
| NFR-45 | Smooth hover effects & transitions                                                                                                                                          |
| NFR-46 | Loading/interaction feedback                                                                                                                                                |
| NFR-47 | High-quality optimized images (placeholders per §8.2 during dev)                                                                                                            |
| NFR-48 | Consistent spacing & alignment (design tokens/grid)                                                                                                                         |
| NFR-49 | Professional error/404 page                                                                                                                                                 |
| NFR-50 | **Image placeholders:** use `https://placehold.co/600x400` (and sized variants) site-wide during development per §8.2; replace with optimized real assets before production |

**Design principle:** Desktop = traditional professional business website. Mobile & tablet = modern business application (not a scaled-down desktop).

### 8.1 Color Palette (Brand System)

A modern, professional and accessible palette. All text/background pairs must meet **WCAG AA** contrast (>= 4.5:1 for normal text, >= 3:1 for large text/UI). Palette is defined as CSS custom properties (design tokens) for consistency and easy theming.

#### Primary & Brand Colors

| Role               | Name           | Hex       | RGB             | Usage                                               |
| ------------------ | -------------- | --------- | --------------- | --------------------------------------------------- |
| Primary            | Corporate Blue | `#2563EB` | `37, 99, 235`   | Primary buttons, links, active nav, key accents     |
| Primary Dark       | Deep Navy      | `#1E3A8A` | `30, 58, 138`   | Hover states, dark sections, footer background      |
| Primary Light      | Soft Blue      | `#DBEAFE` | `219, 234, 254` | Tinted backgrounds, badges, highlights              |
| Secondary / Accent | Amber          | `#F59E0B` | `245, 158, 11`  | Primary CTA highlights, icons, stats, hover accents |
| Accent Dark        | Amber-Deep     | `#B45309` | `180, 83, 9`    | Accent hover states (for contrast)                  |

#### Neutral Scale (Text, Surfaces, Borders)

| Role        | Name         | Hex       | RGB             | Usage                              |
| ----------- | ------------ | --------- | --------------- | ---------------------------------- |
| Neutral 900 | Ink Black    | `#0F172A` | `15, 23, 42`    | Body text, headings                |
| Neutral 700 | Slate        | `#334155` | `51, 65, 85`    | Secondary text                     |
| Neutral 500 | Slate Gray   | `#64748B` | `100, 116, 139` | Muted text, captions, placeholders |
| Neutral 300 | Light Border | `#CBD5E1` | `203, 213, 225` | Borders, dividers, inputs          |
| Neutral 100 | Cloud        | `#F1F5F9` | `241, 245, 249` | Section backgrounds (alt), cards   |
| Background  | Off White    | `#F8FAFC` | `248, 250, 252` | Page background                    |
| Surface     | White        | `#FFFFFF` | `255, 255, 255` | Cards, panels, nav bar             |

#### Semantic / Feedback Colors

| Role    | Name   | Hex       | RGB           | Usage                                  |
| ------- | ------ | --------- | ------------- | -------------------------------------- |
| Success | Green  | `#16A34A` | `22, 163, 74` | Success messages, valid states, checks |
| Error   | Red    | `#DC2626` | `220, 38, 38` | Form errors, invalid states, alerts    |
| Warning | Orange | `#D97706` | `217, 119, 6` | Warnings, notices                      |
| Info    | Cyan   | `#0891B2` | `8, 145, 178` | Informational highlights, tooltips     |

#### Gradients (optional accents)

- **Hero gradient:** `linear-gradient(135deg, #1E3A8A 0%, #2563EB 100%)`
- **Accent gradient:** `linear-gradient(135deg, #2563EB 0%, #F59E0B 100%)` (use sparingly)

#### CSS Design Tokens (implementation reference)

```css
:root {
  /* Brand */
  --color-primary: #2563eb;
  --color-primary-dark: #1e3a8a;
  --color-primary-light: #dbeafe;
  --color-accent: #f59e0b;
  --color-accent-dark: #b45309;

  /* Neutrals */
  --color-ink: #0f172a;
  --color-slate: #334155;
  --color-muted: #64748b;
  --color-border: #cbd5e1;
  --color-cloud: #f1f5f9;
  --color-bg: #f8fafc;
  --color-surface: #ffffff;

  /* Semantic */
  --color-success: #16a34a;
  --color-error: #dc2626;
  --color-warning: #d97706;
  --color-info: #0891b2;

  /* Gradients */
  --gradient-hero: linear-gradient(135deg, #1e3a8a 0%, #2563eb 100%);
  --gradient-accent: linear-gradient(135deg, #2563eb 0%, #f59e0b 100%);
}
```

**Accessibility note:** White text on `--color-primary` (`#2563EB`) and `--color-primary-dark` (`#1E3A8A`) meets AA; text on `--color-accent` (`#F59E0B`) must be dark ink (`--color-ink`) for sufficient contrast. Verify all combinations with a contrast checker before sign-off.

> **Note:** This is a proposed reference palette. Final brand colors will be confirmed with the client (see Open Questions). Once approved, these become the single source of truth for all pages.

### 8.2 Image Placeholders (Development Phase)

Real brand/project images are not available yet. During development, **every image across the site must use the placeholder service `https://placehold.co`** so layouts can be built and reviewed with realistic image blocks. Placeholders are replaced with optimized real assets before production go-live.

**Default placeholder:** `https://placehold.co/600x400`

| Image Type                      | Recommended Size        | Placeholder URL Example         |
| ------------------------------- | ----------------------- | ------------------------------- |
| Hero / Banner                   | 1600x900 (or 1920x1080) | `https://placehold.co/1600x900` |
| Service thumbnail / card        | 600x400                 | `https://placehold.co/600x400`  |
| Project thumbnail / card        | 600x400                 | `https://placehold.co/600x400`  |
| Project gallery image           | 1200x800                | `https://placehold.co/1200x800` |
| Testimonial avatar              | 200x200                 | `https://placehold.co/200x200`  |
| Team member photo               | 400x400                 | `https://placehold.co/400x400`  |
| Company logo (placeholder)      | 200x60                  | `https://placehold.co/200x60`   |
| Open Graph / social share image | 1200x630                | `https://placehold.co/1200x630` |

**Branded placeholder (optional):** placehold.co supports custom background/text colors, so placeholders can match the palette in Section 8.1:

```text
https://placehold.co/600x400/DBEAFE/1E3A8A?text=Service+Image
```

**Implementation rules:**

```html
<img
  src="https://placehold.co/600x400/DBEAFE/1E3A8A?text=Service+Image"
  alt="Descriptive text for the actual image"
  width="600"
  height="400"
  loading="lazy"
  decoding="async"
/>
```

- Always include a meaningful `alt` attribute (even on placeholders) so accessibility and SEO hold up.
- Always set `width` and `height` (matching the placeholder dimensions) to prevent layout shift (CLS).
- Lazy-load below-the-fold images (`loading="lazy"`); use eager/priority load only for the hero image.
- Above-the-fold hero images should set `fetchpriority="high"` and skip lazy loading.
- Every placeholder URL must be tracked so it is replaced with a real, optimized (WebP/AVIF) image before production.
- Do **not** ship placehold.co URLs to production; they are for development/mockup only.

---

## 9. Assumptions & Dependencies

| ID   | Assumption / Dependency                                                                      |
| ---- | -------------------------------------------------------------------------------------------- |
| A-01 | Brand assets (logo, colors, fonts, copy, images) will be provided by the client.             |
| A-02 | Content for services, projects and testimonials will be supplied as final copy before build. |
| A-03 | A single brand color/typography system will be used site-wide.                               |
| A-04 | No backend exists this phase; enquiries are validated but not transmitted.                   |
| A-05 | UI framework is **Tailwind CSS** (confirmed).                                                |
| A-06 | Icons via Bootstrap Icons or Font Awesome; fonts via Google Fonts.                           |
| A-07 | Hosting will serve static files over HTTPS.                                                  |
| A-08 | Browser support targets modern evergreen browsers only.                                      |

---

## 10. Constraints

- Must be built with HTML5, CSS3, Vanilla JS only, using **Tailwind CSS** (confirmed) for styling, plus approved icons/fonts.
- No backend framework, database, CMS or admin panel.
- No server-side enquiry processing or file uploads.
- Assets must be optimized (WebP/AVIF, lazy-load); during development use `https://placehold.co` placeholders (see Section 8.2).
- Code must be clean, organized and reusable (shared header/footer partials).
- Mobile-first development approach.

---

## 11. Acceptance Criteria (Project-Level Definition of Done)

A release is accepted when **all** of the following hold:

1. All FRs marked **M** pass their acceptance criteria.
2. All NFRs marked **M** are verified (performance, SEO, accessibility, security, responsive).
3. Site renders correctly on desktop (1920/1366), tablet (portrait/landscape), and mobile (320–428) with **no horizontal scroll**.
4. All navigation, dropdowns, mobile drawer, portfolio filtering, testimonial slider and form validation work correctly.
5. Every page has unique title, meta description, canonical (where applicable) and semantic structure.
6. `robots.txt`, `sitemap.xml`, `favicon.ico` present and valid.
7. Enquiry form validates required/email/phone and shows success/error feedback; no localStorage persistence.
8. Lighthouse targets met (KPI-01..03) and LCP <= 2.5s (KPI-04).
9. Code is organized per approved structure; assets optimized.

---

## 12. Future Phases (Out of Current Scope)

- Backend (Laravel/FlightPHP) + MySQL for dynamic content.
- Admin panel & authentication.
- Server-side enquiry delivery (email/CRM integration).
- File upload support.
- Blog / booking / payments.

> **Integration-readiness note:** The static data contracts in Section 7 and stable page contracts are designed so a future backend can replace static content without a full redesign.

---

## 13. Requirement Traceability Matrix (Sample)

| Business Requirement (referance.md) | SRS Reference                  |
| ----------------------------------- | ------------------------------ |
| FR-01 Home Page                     | FR-01.1 – FR-01.10, NFR-16..26 |
| FR-02 About Us                      | FR-02.1 – FR-02.7              |
| FR-03 Services                      | FR-03.1 – FR-03.13             |
| FR-04 Projects                      | FR-04.1 – FR-04.14             |
| FR-05 Testimonials                  | FR-05.1 – FR-05.8              |
| FR-06 Service Enquiry               | FR-06.1 – FR-06.8, NFR-32..37  |
| FR-07 Contact Us                    | FR-07.1 – FR-07.7              |
| FR-08 Navigation                    | FR-08.1 – FR-08.7              |
| FR-09 SEO                           | NFR-16 – NFR-26                |
| Responsive Design                   | NFR-01 – NFR-08                |
| Performance                         | NFR-09 – NFR-15                |
| Security & Validation               | NFR-32 – NFR-37                |

---

## 14. Open Questions (For Client Sign-off)

> **Decided:** CSS framework = **Tailwind CSS**; image placeholders = **`https://placehold.co`** during development (see §8.2).

1. Final business name, logo and typography? (A proposed color palette is available in **Section 8.1** – approve or provide brand colors.)
2. How many services, projects and testimonials will the initial content include?
3. Are project categories defined (list them)?
4. Should the mobile experience include a **bottom navigation bar** (recommended for app-like feel)?
5. Provide exact NAP (Name, Address, Phone), email and social media URLs.
6. Is a Google Maps embed required on Contact?
7. Testimonial display: static cards or JS carousel?

---

_End of Document – SRS-BPW-001 v1.0 (Draft) – For Review & Approval._
