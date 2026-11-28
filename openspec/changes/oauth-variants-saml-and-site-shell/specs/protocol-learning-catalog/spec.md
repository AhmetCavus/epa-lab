# Protocol learning catalog

## Purpose

Help learners choose protocol families and safely explore their distinct workflows while
preserving the existing verified OAuth and conceptual ePA experiences.

## ADDED Requirements

### Requirement: Family navigation preserves existing workspaces
The catalog SHALL show OAuth/OIDC, ePA and SAML. OAuth SHALL open a subpage with Code,
Device, Client Credentials, Refresh Token and OpenID Connect choices. Existing workspace
and callback URLs SHALL remain valid; Code SHALL link to its existing workspace.

#### Scenario: Navigate families and variants
- **WHEN** a learner selects OAuth/OIDC
- **THEN** five named choices appear, with Code opening the existing Code/OIDC workspace
- **AND** ePA still opens its existing simulation and SAML opens its own simulation.

### Requirement: Additional protocols are bounded local simulations
New flows SHALL provide explicit Start, Step, Reset, playback, event recap and inspection
using deterministic safe examples. They MUST make zero provider/BFF/resource requests,
create no credentials and expose no live action, including on crafted live URLs.

#### Scenario: Advance and inspect without service traffic
- **WHEN** any new simulation is started, stepped, replayed, reset or translated
- **THEN** its finite events and recap remain consistent without service requests
- **AND** an explicit negative example stops with a truthful simulated rejection.

### Requirement: Protocol explanations preserve roles and boundaries
Device SHALL distinguish the constrained device from the authorizing browser and explain
polling. Client Credentials SHALL represent a confidential machine client without user
login. Refresh SHALL assume a prior grant. OIDC SHALL distinguish identity from OAuth
authorization. SAML SHALL explain SP-initiated browser SSO and assertion validation.

#### Scenario: Correct protocol-specific results
- **WHEN** a learner completes a flow
- **THEN** its actors, channels, summary and simulated success/rejection match that protocol
- **AND** no new flow presents a real token, SAML assertion or FHIR response.

### Requirement: Navigation and learning remain accessible
All new content SHALL support German/default and English, keyboard operation, narrow
layouts, reduced motion and native browser zoom. View, language and theme changes SHALL
preserve progress; leaving/reloading a simulation SHALL clear its in-memory attempt.

#### Scenario: Preserve progress while changing presentation
- **WHEN** a learner changes locale, theme or Explore/Inspect
- **THEN** the same revealed event sequence remains, with accessible translated content
- **AND** no implicit authentication, resource request or simulation restart occurs.
