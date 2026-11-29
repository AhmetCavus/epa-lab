# Proposal

**APPROVED by the owner request, 2026-11-28:** create proposal/update artifacts and
start implementation immediately, without questions. Include verified targeted SPA
deployment under the standing completed-iteration workflow. Preserve existing pages,
live Code/OIDC, ePA, backend/provider/data and unrelated services. This explicit request
supersedes the skill's usual separate planning/apply conversation gate for this change.

## Why

The catalog needs a clear choice of OAuth learning journeys and a basic SAML simulation.
The application also needs discoverable source code, theme controls and a consistent footer.

## What Changes

- OAuth/OIDC opens a selection subpage with Code Flow, Device Flow, Client Credentials,
  Refresh Token and OpenID Connect. Code retains its existing workspace and live binding.
- Add deterministic, simulation-only walkthroughs for Device, Client Credentials, Refresh,
  OIDC identity basics and SAML SP-initiated browser SSO. Keep ePA behavior unchanged.
- Reuse Explore/Inspect, playback and event recap with honest simulated provenance and
  protocol-appropriate participants; never use synthetic FHIR controls for these flows.
- Add repository link and explicit persistent light/dark controls following Assma's approach.
- Add a shared accessible footer with operator/source links and factual storage information.
- Record unresolved product/legal decisions for next session rather than interrupting work.

## Capabilities

### New Capabilities

- `protocol-learning-catalog`: family/subpage navigation, bounded protocol simulations,
  truthful availability, stable existing URLs and strict separation from live execution.
- `application-appearance-and-footer`: source navigation, light/dark preference, shared
  localized footer and storage disclosure without altering protocol state.

### Modified Capabilities

No published main specs exist. Preserve and extend the implemented unarchived unified-shell
contracts; do not archive or rewrite their historical acceptance evidence.

## Impact

Frontend capability/UI, static mission declarations, DE/EN resources, CSS and focused tests
in `apps/playground`; affected UX, OpenSpec and release evidence. No new dependency, service,
backend API, OAuth grant enablement, provider policy, account, database or route exposure.
Public deployment changes only the reviewed SPA image pin and existing Playground container.
