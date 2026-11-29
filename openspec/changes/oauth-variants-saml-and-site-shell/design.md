# Design

## Context

The existing static registry owns mission definitions and the application composes a
shared header. OAuth Code/OIDC and ePA already have isolated simulation controllers;
MissionControl renders neutral protocol-flow components and a latest-event recap.
Assma's Controls, preferences and SiteFooter were inspected read-only. Reuse its source
link, explicit theme control and native storage dialog patterns, not its business logic.

## Goals / Non-Goals

Goals: family selection, finite protocol-accurate simulations, source/theme controls,
footer, bilingual accessible rendering and targeted publication of the frontend.
Non-goals: new live grants, SAML federation integration, backend/provider changes,
credentials, universal protocol DSL, dynamic plugins or new dependencies.

## Decisions

- Keep `/missions/oauth-oidc/workspace` and ePA routes unchanged. Add `/missions/oauth`
  as the family selection page, with five choices including OIDC identity basics. The
  detailed final hierarchy omitted OIDC, but the initial request includes it; retain
  it as a clearly described identity-layer lesson instead of inventing an OAuth grant.
- Register five concrete local walkthroughs: Device, Client Credentials, Refresh, OIDC
  identity basics and basic SP-initiated SAML SSO. Use a small bounded progression helper
  over statically authored mission-owned steps, not a configurable protocol engine.
- Reuse neutral events/selection/playback/Inspect. Strictly extend the local simulated
  projection allowlist for named new IDs/actors only; do not change OAuth wire decoders.
  New simulations have protocol-specific completion panels, never synthetic FHIR controls. Resource-focus presentation styles remain limited to the existing resource-capable missions, so lesson tabs stay visible after Inspect → Explore.
- Device separates constrained device and authorizing user-agent, pending/slow-down and
  expiry. Client Credentials has no Resource Owner login. Refresh assumes an existing
  grant and depicts rotation as an example, not universal issuance. OIDC explains ID
  Token issuer/audience/signature/nonce checks without producing a token. SAML depicts
  AuthnRequest, browser Response delivery and SP signature/audience/recipient/time checks
  without claiming actual XML signature validation or usable assertion generation.
- Preserve the navy default. Store only explicit `auth-protocol-playground.theme` choices
  with guarded access; theme and language do not remount mission controllers. Add a
  light palette for existing panels/controls/diagrams, not an invert filter.
- Footer uses shared product/source links, the existing operator's YappAI imprint link,
  factual local privacy/storage information and a native dialog. Do not invent AGB or
  retention/legal-basis guarantees. Keep legal completeness questions for later review.

## Risks / Trade-offs

- Catalog changes intentionally supersede two-card/direct-OAuth-CTA assertions; update
  those tests while preserving direct legacy route and runtime/security regressions.
- Hardcoded navy surfaces require systematic light-mode coverage with real screenshots,
  axe and native zoom; dark diagrams/code panes may retain their own readable surface.
- New local lesson helper must remain bounded and unable to issue API requests. Verify
  crafted live URLs, repeated/reset actions, historical selection and state cleanup.

## Migration Plan

Build/test ordinary and public SPA; deploy only its reviewed immutable pin/container in
the existing host profile. Preserve BFF, Keycloak, HAPI, databases, private SPA and routing.
Verify public family navigation, each simulation, both themes/locales and the preserved
live entry. Retain private prior pin/environment backup for targeted SPA rollback.

## Open Questions

Deferred to next session as explicitly requested: whether any new flow should later
become live; deeper SAML bindings/logout; further Device failure branches; owner-approved
comprehensive legal/retention wording. Current release deliberately implements none of
those extensions. No unresolved decision blocks the simulation-only iteration.

## Protocol sources

- https://www.rfc-editor.org/rfc/rfc8628 (Device)
- https://www.rfc-editor.org/rfc/rfc6749 (Client Credentials §4.4, Refresh §6)
- https://www.rfc-editor.org/rfc/rfc9700.html (current OAuth security practices)
- https://openid.net/specs/openid-connect-core-1_0.html (OIDC Code and validation)
- https://docs.oasis-open.org/security/saml/v2.0/saml-core-2.0-os.pdf
