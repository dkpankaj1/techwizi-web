# Git Workflow — TechWizi Static Business Portfolio

| Field       | Value      |
| ----------- | ---------- |
| Document ID | PM-GIT-001 |
| Version     | 1.1        |
| Status      | Active     |
| Date        | 2026-12-07 |

## Observed Repository State (2026-12-07, after M8)

| Item        | Value                                                           |
| ----------- | --------------------------------------------------------------- |
| Repository  | Local `git` repo at `d:\techwizi`                               |
| Branches    | `main`, `develop` (current) + 14 feature branches               |
| Base commit | `db5565b` (main); `develop` @ `8195b27` after M1–M6 + M8 merges |
| Remote      | Not configured                                                  |
| Untracked   | `docs/`                                                         |
| Modified    | `initial_requirement.md`                                        |

> `develop` already exists (cut from `main`). No remote — merges are local until a remote is added (needs user authorization).

## Branch Model

| Prefix                  | Purpose                 | Cut From  | Merges Into                   |
| ----------------------- | ----------------------- | --------- | ----------------------------- |
| `feature/TASK-###-slug` | Feature tasks           | `develop` | `develop`                     |
| `bugfix/BUG-###-slug`   | Bug fixes during dev    | `develop` | `develop`                     |
| `hotfix/BUG-###-slug`   | Urgent production fixes | `main`    | `main` + `develop`            |
| `release/x.y.z`         | Release preparation     | `develop` | `main` then back to `develop` |

**Rules:** lowercase, hyphenated slugs. Features merge only after QA passes. No force-push, no branch deletion, no merges into protected (`main`/`develop`) branches without explicit user authorization.

## Flow

```mermaid
graph LR
  D[develop] -->|cut| F[feature/TASK-###]
  F -->|QA pass| D
  D -->|cut| R[release/x.y.z]
  R -->|authorize| MAIN[main]
  MAIN -->|back-merge| D
```

## Pull Requests

- Title: `TASK-###: <title>`.
- Checklist: completion report linked · tests/verification listed · QA decision recorded · branch up to date with base.

## Merge Recommendation

Recommend a merge only when the task passes the completion gate and the branch is up to date with its base. Recommending ≠ merging; merging into `main`/`develop` requires explicit user authorization.

## Branch Register

| Branch                             | Task/Bug                         | Base                                                                  | Status     | QA Decision            | Notes                                                        |
| ---------------------------------- | -------------------------------- | --------------------------------------------------------------------- | ---------- | ---------------------- | ------------------------------------------------------------ |
| `main`                             | — (protected)                    | —                                                                     | Active     | —                      | Production branch                                            |
| `develop`                          | — (integration)                  | `main`                                                                | Active     | —                      | Created 2026-12-06                                           |
| `feature/TASK-001-scaffold`        | TASK-001, TASK-023               | develop                                                               | Merged     | PASS WITH OBSERVATIONS | Merged to develop (61942a4)                                  |
| `feature/TASK-035-ui-polish`       | TASK-035                         | `feature/TASK-034-chat-content` @ `8195b27`                           | Completed  | Pass (round 3)         | Tip `dc48d2a`; merge recommended first (stack base)          |
| `feature/TASK-036-chat-demo`       | TASK-036 (+ BUG-010/011 fixes)   | `feature/TASK-035-ui-polish` @ `dc48d2a`                              | Completed  | Pass (round 3)         | Tip `d639641`; QA round 3 passed; merge second               |
| `feature/TASK-037-messenger-panel` | TASK-037 to TASK-041             | `feature/TASK-036-chat-demo` @ `d639641` (develop lacks TASK-035/036) | Completed  | Pass (round 3)         | Tip `6de36dc`; M9 exit passed; merge last (top of the stack) |
| `bugfix/TASK-042-chat-polish`      | TASK-042 (BUG-012, OBS-M9-01/03) | `develop` (after the stack is merged)                                 | Planned    | Not tested             | Housekeeping + polish only                                   |
| `feature/TASK-002-header-footer`   | TASK-002, TASK-024               | develop                                                               | Merged     | PASS WITH OBSERVATIONS | Merged to develop (e2bdb8e)                                  |
| `feature/TASK-003-navigation`      | TASK-003, TASK-025               | develop                                                               | Merged     | PASS WITH OBSERVATIONS | Merged to develop (8b4a224)                                  |
| `feature/TASK-004-ui-components`   | TASK-004, TASK-027               | develop                                                               | Merged     | PASS WITH OBSERVATIONS | Merged to develop (b9697f6)                                  |
| `feature/M2-home-about`            | TASK-005–008                     | develop                                                               | Merged     | PASS WITH OBSERVATIONS | Merged to develop (f14a013)                                  |
| `feature/M3-services`              | TASK-009–010                     | develop                                                               | Merged     | PASS WITH OBSERVATIONS | Merged to develop (6ee5490)                                  |
| `feature/M4-projects`              | TASK-011–012, TASK-028           | develop                                                               | Merged     | PASS WITH OBSERVATIONS | Merged to develop (74da2e5)                                  |
| `feature/M5-testimonials-contact`  | TASK-013–016                     | develop                                                               | Merged     | PASS WITH OBSERVATIONS | Merged to develop (f35d149)                                  |
| `feature/M6-seo-perf-a11y`         | TASK-017–020                     | develop                                                               | Merged     | PASS WITH OBSERVATIONS | Merged to develop (7d8f3df); TASK-019 re-scoped + Completed  |
| `feature/TASK-030-mobile-header`   | TASK-030                         | develop                                                               | Merged     | PASS WITH OBSERVATIONS | Merged to develop (`8922a53`)                                |
| `feature/TASK-031-bottom-sheet`    | TASK-031                         | develop                                                               | Merged     | PASS WITH OBSERVATIONS | Merged to develop (`cb5708e`)                                |
| `feature/TASK-032-more-sheet`      | TASK-032                         | develop                                                               | Merged     | PASS WITH OBSERVATIONS | Merged to develop (`0be5477`)                                |
| `feature/TASK-033-chat-launcher`   | TASK-033                         | develop                                                               | Merged     | PASS WITH OBSERVATIONS | Merged to develop (`be529bd`)                                |
| `feature/TASK-034-chat-content`    | TASK-034                         | develop                                                               | Merged     | PASS WITH OBSERVATIONS | Merged to develop (`8195b27`)                                |
| `feature/TASK-005-home-top`        | TASK-005                         | develop                                                               | Planned    | Not tested             |                                                              |
| `feature/TASK-006-home-featured`   | TASK-006                         | develop                                                               | Planned    | Not tested             |                                                              |
| `feature/TASK-007-home-sections`   | TASK-007                         | develop                                                               | Planned    | Not tested             |                                                              |
| `feature/TASK-008-about`           | TASK-008                         | develop                                                               | Planned    | Not tested             |                                                              |
| `feature/TASK-009-services-list`   | TASK-009                         | develop                                                               | Superseded | Not tested             | Built on `feature/M3-services`                               |
| `feature/TASK-010-services-detail` | TASK-010                         | develop                                                               | Superseded | Not tested             | Built on `feature/M3-services`                               |
| `feature/TASK-011-projects-list`   | TASK-011                         | develop                                                               | Superseded | Not tested             | Built on `feature/M4-projects`                               |
| `feature/TASK-012-projects-detail` | TASK-012                         | develop                                                               | Superseded | Not tested             | Built on `feature/M4-projects`                               |
| `feature/TASK-013-testimonials`    | TASK-013                         | develop                                                               | Planned    | Not tested             |                                                              |
| `feature/TASK-014-contact`         | TASK-014                         | develop                                                               | Planned    | Not tested             |                                                              |
| `feature/TASK-015-enquiry-form`    | TASK-015                         | develop                                                               | Planned    | Not tested             |                                                              |
| `feature/TASK-016-contact-config`  | TASK-016                         | develop                                                               | Planned    | Not tested             |                                                              |
| `feature/TASK-017-seo`             | TASK-017                         | develop                                                               | Planned    | Not tested             |                                                              |
| `feature/TASK-018-a11y`            | TASK-018                         | develop                                                               | Planned    | Not tested             |                                                              |
| `feature/TASK-019-performance`     | TASK-019                         | develop                                                               | Planned    | Not tested             |                                                              |
| `feature/TASK-020-404-polish`      | TASK-020                         | develop                                                               | Planned    | Not tested             |                                                              |
| `bugfix/TASK-021-qa-fixes`         | TASK-021                         | develop                                                               | Planned    | Not tested             |                                                              |
| `release/1.0.0`                    | TASK-022                         | develop                                                               | Planned    | Not tested             | Merge to `main` requires authorization                       |

## .gitignore Recommendation

Add before first feature commit (needs developer action): `node_modules/`, build output dir, OS files (`.DS_Store`, `Thumbs.db`). Keep `docs/`, `images/`, source `.css/.js` tracked.
