# Test Plan — TechWizi Static Business Portfolio

| Field        | Value                                                         |
| ------------ | ------------------------------------------------------------- |
| Document ID  | QA-PLAN-001                                                   |
| Version      | 1.1                                                           |
| Status       | Active                                                        |
| Project Type | Static frontend (HTML5/CSS3/Vanilla JS/Tailwind) — no backend |

## Scope

Verification of tasks in `docs/project-management/task-backlog.md` against `docs/requirements.md` **v1.4** (approved 2026-12-07, including the M8 enhancement batch REQ-118–REQ-131).

## Approach & Test Types

- **Static code review** of `git diff develop...HEAD` (structure, tokens, security, accessibility markup).
- **Syntax checks** via `node --check` for JS/config.
- **Automated browser checks** in Chromium via Playwright (from M1 onward): responsive geometry, interaction flows (overlays, carousel, filtering, form validation), computed contrast, focus and ARIA state, console capture, storage inspection.
- **Manual browser checks** for what automation cannot reproduce (real iOS/Android safe areas, on-screen keyboard, screen-reader output, visual judgement) — recorded as **Executed by user** only when reported.
- No automated test framework exists for this static project (no `package.json`, no test runner); browser assertions are executed ad hoc and quoted as evidence in the test-case and QA reports.

## Environments & Test Data

- OS: Windows; Node v22.18.0 (syntax checks); Chromium via Playwright for browser assertions.
- Local `file://` rendering of the repository; no build step (Tailwind Play CDN).
- Test data: placeholder content only (real copy D-02 / real NAP OQ-05 pending).
- M8 overlays are built at runtime, so the sheet and chat must be exercised after JS init on every page, not read from static markup alone.

## Entry Criteria (per task)

- Task `In Review` with completion report; correct feature branch checked out; environment able to run the available checks.

## Exit Criteria

- Every acceptance criterion verified by a check that asserts the behavior; static-verifiable ACs pass; browser-dependent ACs verified by user before PASS.

## Risks

| ID    | Risk                                                                                                          | Mitigation                                                                     |
| ----- | ------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------ |
| TP-R1 | Browser rendering cannot be executed here                                                                     | Provide exact manual steps; record only user-reported results                  |
| TP-R2 | No automated tests                                                                                            | Compensate with static review + syntax checks                                  |
| TP-R3 | Tailwind Play CDN differs from production build                                                               | Verify prod build at TASK-029                                                  |
| TP-R4 | Device-only behaviours (safe-area insets, on-screen keyboard, screen readers) cannot be reproduced headlessly | Manual device pass recorded during TASK-021; results labelled Executed by user |
| TP-R5 | Runtime-built overlays mean static markup review alone is insufficient                                        | Every overlay AC is verified in a live page (Playwright), not from source      |
