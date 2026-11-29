# Mission Catalog — UX Design

**Status:** APPROVED BASELINE — LOCAL/PRIVATE `001-oidc-pkce` · **Screen:** `/missions`

## Purpose

**Public launch, 2026-11-29.** The official yappai icon appears in the header, browser tab
and mobile bookmark. The public catalog and OAuth selection also serve readable discovery
content before JavaScript starts. The footer links to the localized yappai service page.
If GA4 is configured, the two discovery pages ask for optional consent, and Storage
settings offer withdrawal. The workspace and provider screens remain outside measurement.
See the [launch design](../../openspec/changes/public-launch-discovery-and-analytics/design.md).

**Current extension, 2026-11-28:** show three families in order: OAuth 2.0/OIDC,
unchanged ePA/gematik, SAML. OAuth opens `/missions/oauth` with Code Flow, Device Flow,
Client Credentials Flow, Refresh Token Flow and OpenID Connect identity basics.
Code opens the existing workspace; explicit simulation/live links remain available
according to the current runtime binding. Other new entries are simulation-only,
including basic SP-initiated SAML. Selecting a card does not start any operation.
Existing direct Code/ePA routes and query parameters remain supported.

The navy layout and approved artwork remain the default. A light palette, GitHub
source link and guarded explicit theme selection share the existing application header;
the shared footer remains in normal document flow after the workspace. Its storage
dialog supports Escape/focus return, with local factual privacy information and the
operator's existing imprint. That release introduced no optional tracking.
This extension supersedes the historical two-card and source/theme-free shell below.

**Unified shell and simulations, 2026-11-17:** the approved isolated implementation
reuses the live v2 header and existing artwork/card composition. OAuth offers primary
Simulation starten and secondary Live-Demo starten; ePA offers only a conceptual
Simulation starten. Actions open the selected workspace without starting execution.
Simulation is available without login; live availability follows the existing runtime
binding. The action stack uses equal sizing and a 10px gap, with aligned primary actions.
See the [current contract](../../openspec/changes/unified-shell-and-simulations/specs/unified-application-shell/spec.md).
Earlier fixture-only availability below is dated history superseded for this new UI;
the deployed v2 release remains unchanged until separate release authorization.

**Public-release preparation:** the narrowed approved tasks 1.1–5.2 reuse this visual,
localization and accessibility baseline for an explicit production OAuth build. Public
activation remains excluded; fixtures and conceptual ePA stay intact. See the
[current preparation scope](../../openspec/changes/public-playground-oauth-deployment/preparation-verification.md).

Localization follows Accepted ADR-0004: German is the default regardless of browser language, with English available through the accessible global language control. Both mission cards and availability/preview actions use external translation resources. Brand/protocol names and mission IDs remain stable; language selection does not start a mission.

**Authorized UI Slice 001:** OAuth is labeled **Fixture preview** with a working **Preview fixture** link. ePA remains **Planned** with a working **Preview concept** link to its layout-only fixture. Neither card offers a runnable mission. Only these two entries and real navigation are included.

Visitors should immediately understand which protocol missions exist, what each teaches, which can be run, and how to begin.

## Primary hierarchy

```text
Global Header: Brand | Missions | About/Docs (only if real destinations)
Intro: Learn authentication and authorization by running flows
Mission Grid:
  [OAuth 2.0 / OIDC]      [ePA / gematik]
  Runnable after verified   Planned; no runnable CTA
Optional: How Mission Control works
```

## Mission card design

Minimum fields: `title`, `oneSentenceOutcome`, `topics`, `availability`, and an action that matches that availability. Optional: difficulty/duration **only if grounded**, artwork, mission version. All cards use the same layout; card details belong to the mission definition.

### Availability and CTA behavior

| Availability            | CTA                                                               | Behavior                                 |
| ----------------------- | ----------------------------------------------------------------- | ---------------------------------------- |
| Draft / not deployed    | Preview concept (only if a real preview exists), otherwise no CTA | Must not claim runnable status           |
| Available / verified    | Start mission                                                     | Opens the workspace for that mission     |
| Planned                 | Planned / Learn more (if page exists)                             | Must not initiate unavailable operations |
| Temporarily unavailable | Unavailable                                                       | Explains non-sensitive reason when known |

The **design mockup** may label OAuth “Available” to illustrate its future state. The actual app must not show this until the flow is verified.

## Interaction states to design

The approved frontend-only `mission-control-design-foundation` refinement preserves this two-card layout and working preview navigation. Shared catalog notices use mission-neutral wording; mission names and specific cautions belong to mission declarations. Availability remains Fixture preview / Planned until a real integration is separately verified.

The 2026-10-18 visual refinement uses a compact globe/network hero and distinct code-native mission illustrations, following the reference imagery. Artwork carries the availability badge; shared card anatomy aligns titles, outcomes, topics and preview actions. Quiet inline notices and spacing provide hierarchy without nested bordered cards. Decorative artwork is not interactive, describes no observed traffic and stays outside the accessibility tree.

The owner's 2026-10-19 asset-integration request replaces that generated decorative artwork with the approved JPEGs documented in [visual-references.md](visual-references.md#approved-runtime-artwork). The existing card height, typography, availability and navigation remain. Following the owner's full-width correction, the hero background spans the viewport while copy and cards retain their centered column. Use the wide horizon for desktop and the alternative planet/network image at the existing narrow breakpoint, with cover fitting, focal-point positioning and a readability overlay. Current OAuth and ePA cards use their matching headers; OpenID credential and SAML artwork is copied for future matching missions without adding catalog entries.

Default, hovered, focused (keyboard), loading, available, planned, temporarily unavailable, and empty catalog. Avoid decorative clickable elements without an action. Initially omit searching, filters and sorting: two cards do not warrant them.

## Proposed standard mission integration

**Owner acceptance, 2026-11-11:** the owner accepted this reconciled UX/visual baseline and approved `001-oidc-pkce` for local/private implementation. The [owner decision](../../openspec/changes/001-oidc-pkce/readiness-review.md#consolidated-owner-approval-summary) completes readiness task 1.4; recording it starts no implementation or runtime availability. Current fixture behavior and the recorded visual/artwork refinements above remain the preservation baseline.

The existing OAuth card can expose a real mission only when a separately enabled runtime binding has passed the real acceptance checks. It opens the existing `/missions/oauth-oidc/workspace`; the mission-owned contextual action there starts browser navigation to `GET /api/oauth/login`. Catalog selection alone does not exchange codes or request protected data.

Until that binding is available and verified, preserve the explicit Fixture preview and Planned states and their working preview routes. An absent or unavailable runtime must give a truthful, non-sensitive unavailable state, not a fake successful run. The current public deployment stays fixture-only; local/private integration approval would not authorize publishing authentication routes.

The ePA card remains Planned with a conceptual preview and no runnable action. The existing auth-client's separate PAR demonstration does not change this card's availability. The first standard mission uses Authorization Code + PKCE without PAR; a comparison of the two flows is deferred.

**Implementation alignment, 2026-11-13:** default fixture cards remain unchanged. Only the
explicit private Vite binding adds a separately labeled integration-test link on the OAuth
card; its fixture link selects `?view=fixture`. Neither this link nor focused task-8
verification changes Fixture preview/Planned availability. Runnable promotion remains task
9.5. The public build/deployment contains no enabled binding or backend routing. See the
[runtime guide](../../apps/playground/README.md#explicit-private-execution).

Retain the two-card layout, full-width responsive hero, existing JPEGs, status text independent of color, keyboard navigation and German-default/English copy. No filters, introduction overlay, additional mission card or artwork redesign is required for this integration. The open design questions below remain optional future review topics, not missing first-integration decisions.

Component, API and deployment boundaries are recorded in [system-context.md](../architecture/system-context.md). The [integration design](../../openspec/changes/001-oidc-pkce/design.md), [mission-experience specification](../../openspec/changes/001-oidc-pkce/specs/mission-experience/spec.md) and [consolidated readiness review](../../openspec/changes/001-oidc-pkce/readiness-review.md) govern runtime availability and approval.

## Layout guidance

- Single responsive website; no mobile app. Two columns on large viewports, one column on narrow ones.
- Readable titles and short descriptions are higher priority than artwork.
- A compact visual hero is acceptable; no oversized space imagery obscuring mission selection.
- Clear route back to Catalog from Workspace.

## Open design review questions

- Is an introduction overlay worthwhile for new learners, or should help be inline?
- How prominently should planned missions appear without stealing attention from the runnable mission?
- Does card artwork aid scanability or distract from the learning outcome?

## Acceptance walkthrough

Given the catalog with one available and one planned mission, a visitor can select the available mission with a keyboard; the planned card cannot start a fake flow; the visitor can identify availability without relying on color.

**Visual reference (embedded):**

![Mission Catalog reference](assets/catalog-concept.png)

See [visual-references.md](visual-references.md) for the elements to preserve and the illustrative elements to omit. The image contains speculative controls and mission cards, not an authoritative screen specification.
