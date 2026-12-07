# Progress Report — TechWizi Static Business Portfolio

| Field           | Value                                                                          |
| --------------- | ------------------------------------------------------------------------------ |
| Report Date     | 2026-12-07                                                                     |
| Document ID     | PM-PROG-001                                                                    |
| Source of Truth | `task-backlog.md`                                                              |
| Overall Status  | **In progress** - M1-M6, M8 and M9 complete; M7 pending (37/42 tasks complete) |

## Totals

| Metric      | Count |
| ----------- | ----- |
| Total tasks | 42    |
| Completed   | 37    |
| In Review   | 0     |
| In Progress | 0     |
| Pending     | 5     |
| Blocked     | 0     |

## Milestone Progress

| Milestone                      | Completed / Total | %    | Status                       |
| ------------------------------ | ----------------- | ---- | ---------------------------- |
| M1 Foundation & Design System  | 4 / 4             | 100% | Done                         |
| M2 Home & About                | 4 / 4             | 100% | Done                         |
| M3 Services                    | 2 / 2             | 100% | Done                         |
| M4 Projects                    | 2 / 2             | 100% | Done                         |
| M5 Testimonials & Contact      | 4 / 4             | 100% | Done                         |
| M6 SEO/Perf/A11y/404           | 4 / 4             | 100% | Done (perf items split)      |
| M8 Navigation & Chat (v1.4)    | 7 / 7             | 100% | Done (exit pending ARC-01)   |
| M9 Messenger Chat Panel (v1.6) | 5 / 5             | 100% | **Done** (branch not merged) |
| M7 QA & Release                | 0 / 3             | 0%   | Not started (unblocked)      |

## Blocked Tasks

None currently. (TASK-022 will require real contact data — OQ-05 — to complete, but is not blocked from starting M1–M6.)

## Outstanding Dependencies

| ID     | Dependency                                                                                | Affects                     | Status                                                                                                             |
| ------ | ----------------------------------------------------------------------------------------- | --------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| D-02   | Final copy for services/projects/testimonials                                             | TASK-006, 009–014           | Pending client                                                                                                     |
| OQ-05  | Real NAP/email/social values                                                              | TASK-022                    | Pending client                                                                                                     |
| D-01   | Real optimized images                                                                     | TASK-022                    | Pending client                                                                                                     |
| D-09   | Optional WhatsApp number for a chat quick action                                          | TASK-034                    | Pending client                                                                                                     |
| ARC-01 | `docs/system-architecture.md` + navigation-model and chat-channel ADRs (System Architect) | TASK-021, TASK-022, M8 exit | **Partially done** — ADR-001/ADR-002 live in `docs/technical-decisions.md`; `system-architecture.md` still missing |

## QA Status

- TASK-001: **PASS WITH OBSERVATIONS** (2026-12-06) — merged to `develop` (`61942a4`).
- TASK-002: **PASS WITH OBSERVATIONS** (2026-12-06) — merged to `develop` (`e2bdb8e`).
- TASK-003: **PASS WITH OBSERVATIONS** (2026-12-06) — merged to `develop` (`8b4a224`).
- TASK-004: **PASS WITH OBSERVATIONS** (2026-12-06) — merged to `develop` (`b9697f6`).
- TASK-005–008 (M2): **PASS WITH OBSERVATIONS** (2026-12-06) — merged to `develop` (`f14a013`).
- TASK-009–010 (M3): **PASS WITH OBSERVATIONS** (2026-12-06) — merged to `develop` (`6ee5490`).
- TASK-011–012 (M4): **PASS WITH OBSERVATIONS** (2026-12-06) — round 2 independent QA re-run; completion gate passed; **merged to `develop` (`74da2e5`)**.
- TASK-013–016 (M5): **PASS WITH OBSERVATIONS** (2026-12-07) — round 2 independent QA re-run; completion gate passed; **merged to `develop` (`f35d149`)**.
- TASK-017/018/020 (M6): **PASS WITH OBSERVATIONS** (2026-12-07) — **merged to `develop` (`7d8f3df`)**; BUG-004/005/006/007 found and fixed.
- TASK-019 (M6): **PASS WITH OBSERVATIONS** (2026-12-07) — re-scoped by PM to the static-phase items (REQ-079/081/083); lazy-load, dimensions and load hints verified and **merged to `develop` (`7d8f3df`)**.
- TASK-029 (new): **Pending** — production build & asset optimisation carries the deferred REQ-080/082/084 work (Tailwind compile, minify, WebP/AVIF, Lighthouse).
- TASK-030–034 (M8): **PASS WITH OBSERVATIONS** (2026-12-07) — QA round 1 on the stacked tip `0ce64d0`; completion gate passed; **merged to `develop` (`8922a53`, `cb5708e`, `0be5477`, `be529bd`, `8195b27`)**.
- TASK-035–041 (M8 polish + M9): **PASS WITH OBSERVATIONS** (2026-12-07, round 3 @ `6de36dc`) — 36 test cases (TC-265…TC-300) across 17 pages, 4 viewports, keyboard, no-JS, reduced motion, network and storage; completion gate passed; **not merged** — the stack awaits user authorization. BUG-010 closed (superseded), BUG-011 closed (fixed), BUG-012 opened (Low).
- TASK-027: **PASS** (housekeeping, git verified).
- TASK-028: **PASS** (housekeeping, git verified) — merged via `74da2e5`; **BUG-003 Closed** per QA retest at `702f636`.
- TASK-025: **PASS** (housekeeping, git verified).
- TASK-024: **PASS** (housekeeping, git verified).
- TASK-023: **PASS** (housekeeping, git verified).
- All other tasks: `Not tested`.

## Open Bugs by Severity

| Critical | High | Medium | Low |
| -------- | ---- | ------ | --- |
| 0        | 0    | 0      | 2   |

BUG-001 to BUG-007 remain **closed**. BUG-010 is closed (superseded by REQ-132 v1.6) and BUG-011 is closed (44x44 verified). Three **Low** defects are open:

| ID      | Severity | Title                                                              | Owner                                                                 |
| ------- | -------- | ------------------------------------------------------------------ | --------------------------------------------------------------------- |
| BUG-008 | Low      | Bottom-sheet panel overlaps the bottom-nav top border by 1px       | Frontend Developer (next polish pass)                                 |
| BUG-009 | Low      | "More" bottom-nav item points to About when JS is unavailable      | Frontend Developer / PM (decide accept or fix)                        |
| BUG-012 | Low      | Uncommitted formatting on `assets/js/main.js` (tip != tested tree) | **Closed** by commit `9ee86b8` (formatter committed before the merge) |

## Risks

| Risk                                                 | Impact                           | Mitigation                                                                | Owner        |
| ---------------------------------------------------- | -------------------------------- | ------------------------------------------------------------------------- | ------------ |
| Placeholder content until real assets arrive (RR-01) | Go-live blocked                  | Build with placeholders (REQ-116); swap in TASK-022                       | Client       |
| Real contact data pending (RR-02/OQ-05)              | Cannot finalize contact/go-live  | Centralized config (REQ-117)                                              | Client       |
| Orange palette AA contrast (RR-03)                   | A11y gate                        | Hero heading contrast fixed (BUG-002); full pass in TASK-018              | Developer/QA |
| BUG-003 reformat on M4 branch (RR-05, resolved)      | Merge hygiene / review integrity | Closed via TASK-028 (`702f636`), merged `74da2e5`                         | Developer    |
| Scope creep to backend/CMS (RR-04)                   | Timeline                         | Enforce §1.3 out-of-scope                                                 | PM           |
| M8 reworks navigation already QA-passed (RR-05)      | Regression across 17 pages       | TASK-030–032 ordered before TASK-021 regression; QA covers REQ-118–131    | Developer/QA |
| "Chat" mistaken for live chat (RR-06)                | Scope creep / broken promise     | OQ-08 Option A fixed; REQ-126 disclosure; backend chat stays future phase | PM/Owner     |
| Architecture doc + ADRs missing (RR-07/ARC-01)       | Untraceable decisions; QA gap    | System Architect to create `system-architecture.md` before M8 exit        | Architect    |

## Branch Status

`main` + `develop` active; **`develop` @ `10bafa6`** (M1–M6, M8, M8 polish and M9 merged on 2026-12-07 with user authorization: `d78c9b1` TASK-035, `67b676b` TASK-036, `10bafa6` TASK-037…041). `git diff feature/TASK-037-messenger-panel develop` is **empty**, so the merged tree is byte-identical to the QA-tested tip. `bugfix/TASK-042-chat-polish` is planned from `develop` @ `10bafa6`. No remote configured.

## Next Actions

1. ✅ **M9 complete (5/5)** — QA `PASS WITH OBSERVATIONS`, completion gate and milestone exit passed; **merged to `develop`** (`d78c9b1`, `67b676b`, `10bafa6`).
2. ✅ **Merge authorized and executed** — 035 → 036 → 037 into `develop`; working tree clean apart from the untracked `docs/` and `initial_requirement.md`.
3. **TASK-042** — BUG-012 closed by `9ee86b8` (formatter committed); only OBS-M9-01 (send `aria-describedby`) and OBS-M9-03 (dialog naming) remain - branch `bugfix/TASK-042-chat-polish` from `develop` @ `10bafa6`.
4. **M7** — **TASK-021** full regression (incl. the device-only checks OBS-M8-03/04, EC-32) → **TASK-029** production build → **TASK-022** real assets/NAP + release v1.0.0.
5. **ARC-01 remainder** — `docs/system-architecture.md` is still missing; ADR-001/ADR-002 now exist in `docs/technical-decisions.md`.
6. Client to supply real copy/images (D-02, D-01), real NAP (OQ-05), optional WhatsApp number (D-09), and confirm brand/logo (TASK-026).

## Handoff

- **Status:** M8 (7/7) and M9 (5/5) complete, gated **and merged** to `develop` (`10bafa6`).
- **Handoff to:** **Frontend Developer** (TASK-042 polish, then TASK-029) · **QA** (TASK-021) · **System Architect** (ARC-01 remainder).
- **Authorization:** merge of the 035/036/037 stack was granted and executed 2026-12-07; releasing to `main` still requires explicit approval.
