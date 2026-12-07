# Roadmap — TechWizi Static Business Portfolio

| Field         | Value                                                             |
| ------------- | ----------------------------------------------------------------- |
| Document ID   | PM-ROAD-001                                                       |
| Version       | 1.2                                                               |
| Status        | Active                                                            |
| Based on      | `docs/requirements.md` v1.6 (Approved 2026-12-07)                 |
| Delivery Type | Frontend-only static site (HTML5, CSS3, Vanilla JS, Tailwind CSS) |
| Date          | 2026-12-07                                                        |

> Source of truth for scope: `docs/requirements.md`. This roadmap references requirement IDs (REQ-###); it does not restate them.

## Release Strategy

Single static release delivered in incremental milestones. Each milestone produces testable, deployable pages. Milestones ordered: **foundation → content pages → interactions → quality gates → release**.

| Milestone | Theme                                         | Primary REQs                           | Target Order |
| --------- | --------------------------------------------- | -------------------------------------- | ------------ |
| M1        | Foundation & Design System                    | REQ-110–114, 085, 063–069, 073–074     | 1            |
| M2        | Home & About                                  | REQ-001–017                            | 2            |
| M3        | Services (list + 5 details)                   | REQ-018–030                            | 3            |
| M4        | Projects (list + filtering + 5 details)       | REQ-031–044                            | 4            |
| M5        | Testimonials & Contact (incl. enquiry form)   | REQ-045–062, 102–103, 117              | 5            |
| M6        | SEO, Performance, Accessibility, 404 & Polish | REQ-070–084, 086–109, 115–116          | 6            |
| M8        | Navigation & Chat Enhancements (v1.4)         | REQ-118–131                            | 7            |
| M9        | Messenger Chat Panel (v1.6)                   | REQ-124/126/132/133 (amended), 134–138 | 8            |
| M7        | QA & Release                                  | Project DoD (§11)                      | 9            |

## Dependency Order

```mermaid
graph LR
  M1[M1 Foundation] --> M2[M2 Home & About]
  M2 --> M3[M3 Services]
  M2 --> M4[M4 Projects]
  M3 --> M5[M5 Testimonials & Contact]
  M4 --> M5
  M5 --> M6[M6 SEO/Perf/A11y/404]
  M6 --> M8[M8 Navigation & Chat]
  M8 --> M9[M9 Messenger Chat Panel]
  M9 --> M7[M7 QA & Release]
```

## Release Milestones

- **v1.0.0 (Production):** All M-priority REQs pass, quality gates met (Lighthouse Perf ≥ 90, A11y ≥ 90, SEO ≥ 95; LCP ≤ 2.5s), placeholders and dummy contact data replaced (REQ-116, REQ-117 / OQ-05).

## Key Risks (Roadmap-Level)

| ID    | Risk                                                                        | Impact                                                       | Mitigation                                                                                                | Owner            |
| ----- | --------------------------------------------------------------------------- | ------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------- | ---------------- |
| RR-01 | Final copy/images not supplied                                              | Content pages built on placeholders; go-live blocked         | Build with placeholders (REQ-116); swap before release                                                    | Client / Owner   |
| RR-02 | Real NAP/email/socials pending (OQ-05)                                      | Cannot finalize contact & go-live                            | Centralized config (REQ-117); placeholders now                                                            | Client / Owner   |
| RR-03 | Orange palette contrast fails WCAG AA                                       | Accessibility gate fails                                     | Verify contrast on tokens before M6 sign-off                                                              | Developer / QA   |
| RR-04 | Scope creep (backend/CMS requests)                                          | Timeline slip                                                | Out-of-scope enforced (§1.3); future phase §10                                                            | PM               |
| RR-05 | M8 replaces navigation that already passed QA (M1 drawer, bottom nav items) | Regression in a shipped component; rework of 17 pages        | TASK-030–032 run before the M7 regression (TASK-021), which now covers REQ-118–131                        | Developer / QA   |
| RR-06 | "Chat" read as live chat / real agent inbox                                 | Scope creep, unfulfillable promise in a static phase         | OQ-08 fixed to Option A (scripted widget); disclosure required (REQ-126); backend chat stays out of scope | PM / Owner       |
| RR-07 | Architecture doc + ADRs absent (`docs/system-architecture.md` missing)      | MOD-011/overlay decisions undocumented; QA cannot trace ADRs | **ARC-01** — System Architect to create it before M8 exit                                                 | System Architect |

## Change Log

| Date       | Change                                                                                                                                                               | Type                      |
| ---------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------- |
| 2026-12-06 | Initial roadmap created from approved requirements v1.2                                                                                                              | Baseline                  |
| 2026-12-07 | Added **M8 — Navigation & Chat Enhancements** after sign-off of requirements v1.4 (REQ-118–131); M7 QA/Release re-sequenced to depend on M8; risks RR-05–RR-07 added | Change request (approved) |
| 2026-12-07 | Added **M9 — Messenger Chat Panel** after requirements v1.6 approval (REQ-134–138 + amendments); M7 QA/Release re-sequenced to depend on M9; risk RR-08 added        | Change request (approved) |

## Risk Register Addendum (v1.2)

| ID    | Risk                                                                                                 | Impact                                                         | Mitigation                                                                                                                                     | Owner          |
| ----- | ---------------------------------------------------------------------------------------------------- | -------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- | -------------- |
| RR-08 | Messenger panel reads as a live chat and invites replies that cannot be sent (OQ-12 UI-only)         | Unmet expectation, support noise, perceived broken UI          | Persistent non-collapsible demo label (REQ-134), disabled composer with note (REQ-135), in-panel contact strip (REQ-136), QA cases EC-37/EC-38 | PM / Developer |
| RR-09 | TASK-036 (v1.5 demo + picker) still open with a round-1 `FAIL` while M9 re-presents the same surface | Traceability confusion; possible duplicate fixes across rounds | **TASK-036 retest on v1.5 closes first** (`d639641`); M9 builds on it and only re-presents the surface (REQ-132/133 amended)                   | PM / QA        |
