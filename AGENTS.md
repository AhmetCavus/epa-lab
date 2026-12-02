# Agent Guidelines — Auth Protocol Playground

**GA4 activation (2026-12-02):** the Playground measures consented page views and
button/link clicks with the standard Google tag (stream `G-9KXXP418FN`; the sandboxed-frame
design sent no hits). The public SPA is
`sha256:a6c720dcb30cf32b40a796e89cd9ee551eaf5c99e4f40311dc7367dabd659dcb`. See the
[GA4 activation record](openspec/changes/public-launch-discovery-and-analytics/verification.md#ga4-activation-2026-12-02).

**Public discovery launch (2026-11-29):** the Playground serves official yappai browser
icons, a LinkedIn preview, and crawler-readable catalog and OAuth pages. The public SPA is
`sha256:feacb3a5f63d15f34267aef2e736dd85e3ce7ab5fca7ded936ddd3b44e8b32c0`
with the verified yappai brand wording update.
GA4 was activated later (above). See the
[verified release and recovery record](openspec/changes/public-launch-discovery-and-analytics/verification.md).

**All-mission narration public release (2026-11-28):** German and English event copy
describes actions and results as they happen in each scenario. Mode badges and Inspector
provenance identify the simulation. The release used SPA image
`sha256:2475c10b766c6685ca3982383c9592581064ff69ab88d993081442a5cb2304f5`.
See the [verified release and rollback record](openspec/changes/simulated-http-exchanges-and-progressive-actions/verification.md#all-mission-scenario-narration).

**Simulated HTTP examples public release (2026-11-28):** Code Flow shows JSON at token
issuance and a simulated BFF request plus response after a resource read. Example tokens
are inert in-memory labels. The resource action appears once the example session exists.
The release used SPA image `sha256:ed3b8630684506e481e2e131c15aedcdefd7be5de4b261107f49089ebc93e662`.
See the [verified release and rollback record](openspec/changes/simulated-http-exchanges-and-progressive-actions/verification.md).

**Code Flow narration follow-up (2026-11-28):** the German and English simulation steps
describe the scenario actions in the present tense. The Keycloak identity step remains
actor-local. Both public locales passed on SPA image `sha256:c669b55f1597f6b2365d12f2c199283fc9f29b2cf74b079836f7c5472a276615`.
See the [follow-up verification](openspec/changes/playground-visual-polish-and-flow-motion/verification.md#code-flow-scenario-narration).

**PKCE wording follow-up (2026-11-28):** the German and English learner-facing copy
uses PKCE. Safe technical evidence retains the literal method `S256`. Both public
locales were verified on SPA image `sha256:3155a36eaa1ff0aa7337a935ad18eb064b8d0b69968912fcc405fd0b80b945cb`.
See the [follow-up verification](openspec/changes/playground-visual-polish-and-flow-motion/verification.md#pkce-wording-follow-up).

**Playground facelift public release (2026-11-28):** the OAuth selection now has a featured
Code Flow with simulation and live-demo buttons. Explore highlights active actors and shows
a compact animated exchange. Details uses aligned arrows with finite motion, and both
appearances honor reduced motion. The public SPA is `sha256:1ed7f924fc3735a2e07bef4c4684973accc18c898094ea5ba1ff9252e15e79da`.
Only its pin and container changed. See the [verification and rollback record](openspec/changes/playground-visual-polish-and-flow-motion/verification.md).

**Protocol families and appearance public release (2026-11-28):** the owner explicitly
requested proposal artifacts and immediate implementation without questions. The existing
public SPA now runs `sha256:34056c4e476cfdc802ac0d499f7bb61c0ac89bfbeeeabfdea5610d72bfc86b65`.
The three-family catalog groups five OAuth/OIDC choices at `/missions/oauth`; new Device,
Client Credentials, Refresh, OIDC identity and basic SAML lessons are simulation-only.
Existing Code/ePA URLs and live Code behavior are preserved. Shared GitHub, explicit
dark/light preference and footer/storage information follow the inspected Assma approach.
Only the SPA image pin/container changed; backend/provider/data and routing remain intact.
The full 239-test suite, 29 final navigation-follow-up checks and 40 actual public
flow/locale/theme/viewport combinations pass. See the [release evidence](openspec/changes/oauth-variants-saml-and-site-shell/verification.md).
Deferred questions remain in its design for the next session. No new live grant, SAML
federation service, account/data reset, provider change or archive is authorized.

**Deployment workflow clarified (2026-11-18):** the owner expects completed iterations
to be deployed for review: “After each iteration, I deploy and see the latest stuff.”
For completed, verified, owner-approved Playground implementation iterations, include
targeted deployment to the existing public application and actual public verification
in completion; do not ask for the same release permission again. Stay within the
approved application scope; this is not authorization for unrelated services, new
public endpoints, provider/security policy changes, account/data resets or volume deletion.
This instruction supersedes the earlier separate-release gate for that workflow.

**Explore recap public follow-up (2026-11-18):** the owner requested visible feedback
after simulation Start/Next Step, between the overview and resource section. The
verified public SPA is now
`sha256:1a5ffcc2b923eecd8f03f0e9c3bef5d97ba58b0dec5b5ae113055694fbe6f15c`.
Only its image pin and Playground container changed. Forty-five isolated checks and
eight actual public mission/locale/viewport combinations pass; see
[recap verification](openspec/changes/unified-shell-and-simulations/explore-recap-verification.md).

**Initial unified shell and simulations public release (2026-11-18):** the verified existing
SPA image `sha256:22092c0ba2cc60180d687ca7f932fc503908b5abb8456c3d1b0e8f32989b9442`
now serves the shared overview/workspace header, official branding and explicit
simulations/live entry points. Only `PUBLIC_PLAYGROUND_IMAGE` in private `.env.live`
and `epa-lab-playground` were updated. BFF, provider, HAPI, PostgreSQL and existing
accounts/configuration remain outside this rollout. Actual public DE/EN desktop/mobile,
simulation isolation, live-session restoration and accessibility checks pass. See the
[current release evidence](openspec/changes/unified-shell-and-simulations/public-release-verification.md).
The older release records below retain their historical scope. Do not archive.

**Mission Control V2 public release (2026-11-17):** the owner explicitly approved
“Yes, deploy SPA and BFF now.” The verified immutable `mission-control-ux-v2` SPA/BFF
images now run in the existing `epa-lab-playground` and `epa-lab-auth-client` services.
Only their two image pins in private `.env.live` and those two containers changed.
Actual public UI, provider navigation, owned cancellation/CSRF and DE/EN accessibility pass;
see [live release evidence](openspec/changes/mission-control-ux-v2/public-release-verification.md).
Existing accounts/credentials and Keycloak/HAPI/PostgreSQL configuration/data are unchanged;
original H2 remains offline. No database reset, volume deletion or archive is authorized.
Earlier implementation-only restrictions below describe the prior approval and are superseded
only for this explicitly authorized two-service release. Future releases need their own instruction.

**Mission Control implementation authorization (2026-11-16):** the owner approved
`mission-control-ux-v2` tasks 1.1–6.6 (all 26) on `feat/mission-control-v2`, in task order.
Match the four approved navy visual references and baseline, with actual browser captures,
comparison/correction and functional/security/accessibility verification before completion.
Use isolated verification only. Do not deploy, change production infrastructure, modify
Keycloak/HAPI policies/data or archive. Existing OAuth/session/CSRF/ownership and ePA/PAR
boundaries remain authoritative. Explorer is enabled by current standard authentication;
no preliminary read, eligibility store or resource-catalog endpoint is authorized.
The isolated implementation and all 26 verification tasks are complete (2026-11-17);
see the [acceptance matrix](openspec/changes/mission-control-ux-v2/acceptance-matrix.md).
The subsequent owner-approved public release is recorded above; the change remains unarchived.

**Current live public deployment (2026-11-16):** the owner approved
`public-playground-oauth-deployment` tasks 6.1/6.2 and explicitly instructed replacing the
old public fixture site in place. The live OAuth mission is deployed and actual private,
public HTTPS, resource, proxy/security and accessibility acceptance pass. Yoster and root
host/playground lifecycle commands use `infrastructure/docker-compose.host.yml` with private
`.env.live`; live build overrides are disabled. There is one public playground container.
See [current evidence](openspec/changes/public-playground-oauth-deployment/live-release-verification.md).
Task 6.1 is checked; 6.2 retains only the owner acceptance record. Do not archive.

Keycloak runs immutable production-mode 26.8.2 on the existing PostgreSQL `keycloak` database.
Retain original H2 offline; never reset databases, delete volumes, change HAPI data/privileges
or replace unrelated services. Preserve `.env.live` and privately delivered `.env.live-demo`
(0600, ignored). Provider proxy DNS refresh and the reserved Nginx backend address are part
of the verified deployment. Earlier preparation-only/public-fixture restrictions below
are dated history and are superseded for this explicitly approved release. Earlier failed
attempts and reviewed recoveries remain recorded in the linked evidence.

**Owner preparation authorization (2026-11-16):** resume
`public-playground-oauth-deployment` tasks **5.3–5.5** for fresh PostgreSQL-backed
Keycloak 26.8.2 preparation. The owner accepts recreated users, regenerated signing keys,
invalidated sessions and incompatible old tokens/credentials; no H2 migration is required.
Diagnose existing PostgreSQL read-only, propose a targeted data-preserving recovery, prepare
database/role configuration and the immutable image, and update verification/release evidence.
Do not change live PostgreSQL or create live database objects without separate approval.
The owner subsequently approved the proposed one-container PostgreSQL restart/read-only
postchecks, then separately approved the fresh `keycloak` database, least-privilege
`keycloak_app` role and its schema with a privately generated credential. These grants
cover only that recovery/addition and the authorized isolated preparation; HAPI data and
configuration remain unchanged.
Do not replace live Keycloak or activate public OAuth; tasks 6.1/6.2 remain unapproved.
Retain original H2 for offline recovery at the separately approved provider handoff.
See [current preparation](openspec/changes/public-playground-oauth-deployment/fresh-keycloak-preparation.md).

**Additional owner authorization (2026-11-14):** `public-playground-oauth-deployment`
is approved for the narrowed preparation tasks **1.1–5.2**. See the current
[scope and evidence](openspec/changes/public-playground-oauth-deployment/preparation-verification.md).
Reuse the existing mission and services; prepare production SPA/Nginx, public HTTPS bindings
and targeted rollout/rollback. Database architecture, HAPI privilege/data migration and
broad readiness reviews are excluded. Genuine activation gates remain separate; the old
isolated 403 is not an outage prerequisite. Preserve public fixtures and existing ePA/data.
Tasks 6.1/6.2 and public activation still need separate release approval.

**Current authorization (2026-11-11):** the project owner approved OpenSpec change `001-oidc-pkce` for **local/private implementation of tasks 2–9**, accepted ADR-0001/ADR-0002, the reconciled UX/visual baseline, security architecture and revised specifications, and completed readiness task 1.4. See the [consolidated owner approval record](openspec/changes/001-oidc-pkce/readiness-review.md#consolidated-owner-approval-summary). The approval-recording step must not start implementation; tasks 2–9 remain unstarted. Subsequent implementation must follow the accepted scope and dependencies.

**Public deployment boundary:** the approved public runtime exposes only the existing OAuth mission and restricted same-origin/provider routes. Administration, legacy ePA and direct FHIR routes remain private; other public features require their own authorization.

The earlier **UI Slice 001** authorization covers the implemented fixture Catalog and mission-agnostic Workspace; its design and behavior remain the preservation baseline.

The owner additionally authorized `capability-first-arch-refactoring` through an explicit apply request. That earlier authorization permits structural frontend changes preserving fixture behavior and visuals; local/private backend integration is authorized separately by `001-oidc-pkce` above.

The owner authorized `localization-foundation` and adoption of ADR-0004 through an explicit apply request on 2026-10-19. That authorization covers German-default/English frontend localization; it does not extend the separate local/private integration or public-deployment scope recorded above.

The owner authorized deployment of the existing fixture-only `apps/playground` at `auth-playground.yappai.de` and registration as a Yoster hosted project on 2026-10-19. This permits its static Nginx container, dedicated Compose stack and Traefik routing. That static-hosting grant does not authorize public backend/OAuth integration or exposure of auth-client, Keycloak or HAPI.

On 2026-10-28, the owner authorized Yoster launch configuration for the existing Keycloak AS/IdP, `services/auth-client`, `services/res-server` and `apps/playground`. This permits Compose, container builds, environment setup and manifest changes, including the resource server's PostgreSQL dependency. The playground remains fixture-only; this does not authorize frontend/backend OAuth integration or public backend routing. The resource server submodule remains independently maintained.

## Project conventions

- Use **yappai** on its own as the brand name. Mention Duisburg separately in service descriptions and structured location data.
- All Codex prompts and technical documentation are in English. Current frontend copy supports German (default/fallback) and English per ADR-0004.
- Respect decisions established by the user: browser SPA, NestJS BFF, Keycloak, mission-agnostic catalog and workspace.
- Keep the generic shell unaware of OAuth/ePA nouns, step counts, or specific validation behaviors.
- Mission declarations may be statically registered; do not propose dynamic plugins, universal protocol DSLs, microfrontends or a generic gamification engine without a demonstrated requirement.
- **UI design is part of the contract:** open `docs/design/visual-references.md` and inspect both PNGs in `docs/design/assets/` before any UI implementation. Reuse their layout hierarchy, dark visual language, and interaction emphasis; never treat decorative or protocol-inaccurate mockup elements as functional requirements.
- Design alongside functional specs, not as post-implementation styling. Before a feature is built: UX state + observable scenario + architecture boundary + verification approach must align.
- Do not redefine OAuth roles: Resource Owner/User, Client, Authorization Server and Resource Server are OAuth 2.0 roles; the Identity Provider is an OIDC/federation concept. Here the **BFF** is the OAuth client; SPA is UI/browser user agent; Keycloak implements the AS and IdP roles.
- Browser traffic and direct BFF-to-AS communication are distinct channels. Never label an explanatory inferred/provider-side step as an observed trace.
- Security: no browser-exposed bearer tokens, passwords, authorization codes, PKCE verifiers, client secrets, raw callbacks, cookies or entire HTTP bodies in the learning inspector or routine logs.
- No real patient data, live TI claims, or gematik certification claims.

## Frontend architecture

Follow [ADR-0003](docs/architecture/decisions/ADR-0003-capability-first-code-organization.md) in `apps/playground`:

- Organize code by capability, then responsibility: `ui`, `application`, `domain`, `data`. Create only layers with real implementation; do not add a separate `model` layer.
- UI consumes application behavior and domain contracts. Keep rendering, browser layout and small visual state in UI; keep use-case coordination in application hooks. Application may use its data modules directly.
- Domain contracts are canonical and independent of React, browser APIs, network clients and persistence. Data modules depend on domain contracts and contain no rendering logic.
- Mission owns catalog/definitions/registration/checkpoints. Protocol-flow owns neutral actors/events/selection/diagram/timeline/Inspector and must not import mission or protocol-specific implementations.
- Cross-capability imports use explicit public entries: mission `index.ts`; protocol-flow `contracts.ts` for types, `selection.ts` for application coordination and `index.ts` for UI. Internal modules import their owning modules directly; domains/application must not import a UI barrel. Avoid cycles, including type-only/re-export edges.
- Keep static registration simple. Add shared code only for demonstrated reuse; omit unused layers and speculative repositories, factories, service/controller classes, dependency injection or plugin frameworks.
- Run the focused architecture tests alongside existing browser/accessibility checks when changing imports or ownership. Structural refactors preserve stylesheet/asset contents and observable behavior.

## Localization

Follow Accepted [ADR-0004](docs/architecture/decisions/ADR-0004-localization-and-i18n.md):

- German (`de`) is the default/fallback independent of browser language; English (`en`) is supported. Persist only explicit language choice under `auth-protocol-playground.locale`, with guarded storage access.
- Keep user-facing copy in UTF-8 `src/locales/{de,en}/{common,mission,protocol-flow}.json`, using semantic keys, interpolation and plural forms. Add matching entries in both languages and run localization resource checks.
- Initialize i18next once in `app/i18n.ts` before rendering. Only composition imports resource JSON/i18next; feature UI may use `react-i18next`. Features must not import app initialization. Domain/data/application must not import localization runtimes or dictionaries.
- Domain/data carry neutral content references and stable classifications/IDs; UI resolves text. Never translate technical evidence values, protocol literals or identifiers. Preserve fixture/conceptual/not-observable annotations in both languages.
- Store workspace identity and notification intent rather than translated display text. Language changes must not reset navigation, mission/checkpoint/selection, loaded fixtures or map scale.
- Preserve keyboard/accessibility behavior and design. Verify both languages at narrow widths and actual browser zoom; retain diagram-local scrolling instead of shrinking translated text.

## Decision and change discipline

1. Read `README.md`, `docs/product/vision-and-scope.md`, both UX documents, and architecture ADRs before proposing modifications.
2. When details are unknown, write an **Open Decision** in the relevant file; do not silently invent the answer.
3. Update architecture, UX, and OpenSpec consistently when a decision changes.
4. Implement only explicitly `APPROVED` OpenSpec changes with accepted conditions. `001-oidc-pkce` is approved for local/private tasks 2–9; `public-playground-oauth-deployment` preparation extends through 5.5 within the 2026-11-16 restrictions above. Live PostgreSQL changes/DDL require separate approval, and tasks 6.1/6.2/public activation remain unapproved. Preserve the existing UI baseline and public fixtures. Other changes still require their own authorization.
5. Prefer a complete small vertical slice over creating infrastructure for many future missions.
6. Never edit existing `epa-auth-lab` code or configuration based on assumptions; first verify the chosen repository boundary.

## Definition of Ready for OAuth/backend implementation

- Product scope and first mission outcomes approved.
- Catalog + Workspace interaction model and high-fidelity visuals reviewed.
- A conceptual ePA fixture fits the generic Workspace without changing generic controls or copy.
- SPA/BFF/Keycloak boundaries, resource authorization and event provenance agreed.
- Successful and negative Given/When/Then acceptance cases approved.
- Owner explicitly authorizes implementation.

For `001-oidc-pkce`, readiness review and the owner's explicit local/private approval are recorded in [readiness-review.md](openspec/changes/001-oidc-pkce/readiness-review.md). Runtime implementation and verification remain pending; authorization is not evidence of completed functionality.
