# Technical Decisions (ADRs) — TechWizi Static Portfolio

| Field       | Value                                                            |
| ----------- | ---------------------------------------------------------------- |
| Document ID | TD-BPW-001                                                       |
| Version     | 0.2 (in progress — ARC-01)                                       |
| Status      | **Draft** — ADR-001 and ADR-002 Accepted; remaining ADRs pending |
| Prepared By | System Architect                                                 |
| Date        | 2026-12-07                                                       |

> Scope: this file records architecture decisions for the frontend-only static build.
> It is created now to hold the decisions taken for the navigation model and the chat
> widget. `docs/system-architecture.md` is still outstanding (ARC-01) and will reference
> these ADR IDs.

---

## ADR-001 — Mobile navigation model: bottom navigation + bottom sheets (no drawer)

| Field      | Value                                                                       |
| ---------- | --------------------------------------------------------------------------- |
| Status     | **Accepted**                                                                |
| Date       | 2026-12-07                                                                  |
| Supersedes | The v1.0 mobile drawer (REQ-066)                                            |
| Related    | REQ-074, REQ-118–REQ-122, REQ-127–REQ-131, EC-17–EC-19, EC-22, EC-25, EC-26 |

**Context.** The original SRS specified a hamburger + slide-in drawer for < lg. The client
replaced it with an app-like model: centred logo, right-side call action, a fixed 5-item
bottom navigation and upward bottom sheets for the items that own children
(Services, Projects, More). The chevron indicator on these items was later removed.

**Decision.** Below `lg` (1024px) the site renders: centred header logo with an equal-width
left spacer, a 44px `tel:` call action on the right, no hamburger anywhere, a fixed bottom
nav (Home, Services, Projects, More, Contact) and a runtime-built bottom sheet
(`role="dialog"`, `aria-modal`, focus trap, ESC/backdrop close, scroll lock) for the three
expandable items. Only one overlay is open at a time, with a documented z-order
(header < sheet < bottom nav < chat launcher < chat backdrop < chat panel).

**Alternatives considered.** (1) Keep the drawer — rejected by the client (app-like target).
(2) Inline accordion inside the bottom nav — rejected: unstable layout and poor tap accuracy.
(3) Full-page navigation for Services/Projects — rejected: loses the "All Services" entry point.

**Consequences.** The shared page fragments stay markup-identical (overlays are JS-built), so
17 pages are updated only for cache-busting. Expandability now relies on `aria-haspopup` +
`aria-expanded` alone (EC-26), and the sheet must respect iOS safe areas (REQ-128).

---

## ADR-002 — Chat panel is UI-only in this phase; the messaging API is deferred

| Field   | Value                                                 |
| ------- | ----------------------------------------------------- |
| Status  | **Accepted**                                          |
| Date    | 2026-12-07                                            |
| Related | REQ-125, REQ-126, REQ-132–REQ-138, OQ-12, AS-16, D-10 |

**Context.** The client asked for a WhatsApp/Messenger-style chat panel with an example
conversation ("msg UI"). The site is a static build with no backend (REQ-057), yet a chat
composer invites the expectation of a reply. Two risks had to be managed: (a) implying a
live agent that does not exist, and (b) building throwaway transport code before the
messaging provider is chosen.

**Decision.** Build the messenger UI **now** and the transport **later**. The panel ships with
a persistent demo label ("Example conversation - not live chat"), a disabled composer that
carries the note "Sending is not available in this version - email or call us", and no
stubbed endpoint, `fetch`, timer, socket or stored draft. Real sending, delivery states,
agent routing and attachments become a phase-2 feature behind the same markup (REQ-135,
§10, D-10). Contact is preserved within the panel through a compact 44px contact strip
(enquiry / email / call, plus WhatsApp only when a number is configured).

> **Client confirmation (2026-12-07):** "OQ-12 build ui only i integrate api later" and
> "v1.6 approved" - requirements v1.6 sign-off recorded in `docs/requirements.md` §12.4.

**Alternatives considered.**

1. _Sending via a form fallback_ — prefill the enquiry form with the typed message. Rejected
   for this phase: it creates a second enquiry path that the client has not specified.
2. _Mock transport_ (fake "delivered" ticks, timers). Rejected: it fabricates delivery and
   breaches REQ-125/REQ-126.
3. _Third-party chat embed_ — already excluded by OQ-08 (no external script/cookies).
4. _No composer at all._ Rejected: the client explicitly asked for a messenger look.

**Consequences.**

- Compliance: nothing is transmitted or stored, so REQ-079/085/106 and REQ-103 hold.
- Accessibility: the disabled state must stay exposed to assistive tech (EC-37), and the
  live region announces status text only, never the whole thread (REQ-137).
- Upgrade path: phase 2 replaces only the composer submit handler and adds transport state
  to the thread; no page markup or CSS redesign is needed.
- Branding: generic chat patterns only — no WhatsApp/Messenger marks (AS-13).
