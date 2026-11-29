# Product Vision & Scope

**Status:** DRAFT · **Version:** 0.1 · **Date:** 2026-10-16

## Vision

Make authentication and authorization protocols understandable by executing real flows where available, visualizing role interactions, and inspecting **safe, honest evidence** with clear explanations.

## Intended users

Primary: software developers and architects who need to understand protocols and security boundaries; secondary: readers evaluating technical demonstrations and educational content.

## Product model

**Public discovery launch, 2026-11-29.** The catalog and OAuth selection expose readable
project information and social metadata. The two discovery pages support optional,
consent-based traffic measurement when a dedicated GA4 stream is configured. Protocol
workspaces remain outside analytics. See the
[approved launch change](../../openspec/changes/public-launch-discovery-and-analytics/proposal.md).

**Owner-authorized extension, 2026-11-28:** the catalog groups OAuth 2.0/OIDC under
`/missions/oauth`, preserves the existing Code and ePA workspaces, and adds local
Device, Client Credentials, Refresh Token, OIDC identity and basic SAML walkthroughs.
These lessons demonstrate authored success/rejection examples, not protocol execution.
Only the existing Code mission offers live authentication. The shared header/footer
now include source, explicit dark/light appearance and factual storage information.
See [the approved change](../../openspec/changes/oauth-variants-saml-and-site-shell/proposal.md).
Its targeted SPA release follows the owner's standing deploy-after-iteration workflow;
historical preparation-only restrictions below do not supersede that authorization.

The owner-approved `unified-shell-and-simulations` implementation adds two explicitly
separate learning modes in the existing Mission Control v2: browser-local interactive
simulation for OAuth and conceptual ePA, and the already implemented real OAuth demo.
Simulation creates no real authentication, provider request or resource authority.
Catalog labels/actions reflect that distinction; live ePA remains unavailable.
This isolated frontend work does not authorize a new public release or provider/data change.
Historical fixture-only/no-simulated-result scope below predates this extension.

- **Mission Catalog:** choose a learning journey; see genuinely available vs planned missions.
- **Mission Control Workspace:** common interaction design for the selected mission.
- **Mission Definition:** protocol-specific objectives, actors, educational steps, user actions and explanatory text.
- **Mission Execution Capability:** protocol-specific operations; may require backend APIs or external providers.
- **Run:** an execution instance. Viewing an existing run is different from executing a new protocol transaction.

## First deliverable

**Preparation approval, 2026-11-14:** narrowed tasks 1.1–5.2 of
`public-playground-oauth-deployment` connect the existing mission to a production build and
same-origin HTTPS proxy. Reuse services and data; perform no database/privilege migration.
[Preparation evidence](../../openspec/changes/public-playground-oauth-deployment/preparation-verification.md)
keeps activation gates separate. Public rollout still requires specific release approval.

**Owner approval, 2026-11-11:** the first-mission scope in `001-oidc-pkce`, its reconciled UX/visual baseline, security architecture and revised specifications are accepted for local/private implementation of tasks 2–9. See the [owner approval record](../../openspec/changes/001-oidc-pkce/readiness-review.md#consolidated-owner-approval-summary). This recording step starts no implementation. The existing ePA/PAR demonstration is preserved; a comparison UI remains outside scope. Public real authentication is not authorized and the current public Playground remains fixture-only. Broader future product scope retains its draft status.

The owner authorized **UI Slice 001** as a fixture-only precursor: Catalog and a shared Workspace with OAuth sample explanations and a conceptual ePA layout preview. It lives in isolated `apps/playground` alongside existing repository services. It offers no real protocol execution and does not fulfill or approve the end-to-end deliverable below.

A polished catalog and reusable workspace hosting one genuine end-to-end OAuth/OIDC Authorization Code + PKCE journey. The flow covers Keycloak login, BFF session, safe event inspection, and authorization to access a synthetic protected API resource. A conceptual ePA fixture must also fit the **design** of the workspace, without implementing ePA integration.

## Out of scope for v1

- Native mobile/desktop clients; own login/password form; new authorization server or IdP.
- Real gematik/TI/ePA/VAU connectivity, patient data, certification or regulatory compliance claims.
- Production public multi-tenant deployment, self-service user management, mission analytics, badges/leaderboards, AI tutor.
- Arbitrary protocol scripting, installable mission marketplace or runtime plugin engine.
- PAR and full security-experiment suite until later approved changes.

## Learning outcomes for first mission

A learner can explain: Resource Owner vs Browser vs OAuth Client; Authorization Server vs IdP; front and back channel; Authorization Code/PKCE; purpose of an ID Token vs Access Token; how a Resource Server decides to allow a request; and the difference between observed evidence and interpretation.

## Quality principles

1. **UX-first:** UI design and interaction states are approved before application code.
2. **Mission-agnostic shell:** no OAuth-specific implementation assumptions in reusable screen components.
3. **Truthful telemetry:** provider internals are not falsely presented as observed BFF events.
4. **Secure defaults:** no sensitive tokens or protocol secrets in the frontend inspector.
5. **Real execution:** basic OAuth flow must use actual Keycloak, not merely a scripted animation.
6. **Accessible:** keyboard operability, focus visibility, contrast, reduced motion; target WCAG 2.2 AA.
7. **Capability first:** new infrastructure only when justified by an approved scenario.

## Decisions requiring review

- Product language: German by default with English support and explicit local language selection, per Accepted ADR-0004 and the approved frontend-only `localization-foundation` change. Technical documentation remains English.
- Static, fixture-only UI hosting at `auth-playground.yappai.de` and Yoster registration were authorized on 2026-10-19. Public hosting of real authentication and backend execution still requires separate review and authorization.
- Initial catalog: OAuth/OIDC (availability pending verification) and ePA/gematik (planned). Other mission families are conceptual only.
- One integrated learning workspace rather than a separate gamification engine.
- Repository boundary for `001-oidc-pkce`: reuse this checkout's `apps/playground`, `services/auth-client`, `infrastructure/keycloak` and canonical `services/res-server`, per the accepted integration design; create no duplicate BFF or Resource Server.
