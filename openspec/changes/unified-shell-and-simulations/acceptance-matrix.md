# Unified shell and simulations — acceptance matrix

**Subsequent public release, 2026-11-18:** the completed verified SPA is deployed under
the owner's clarified deployment workflow. See [actual public verification](public-release-verification.md).

Original scope: isolated implementation of the 22 approved tasks, without public release or archive.
The two [specifications](specs/) define **18 requirements / 32 scenarios**. Each scenario
is covered below; exact commands, corrections and limitations are in
[implementation verification](implementation-verification.md).

The owner-requested 2026-11-18 recap follow-up adds one requirement and three scenarios.
`tests/simulation-recap.spec.ts` verifies latest-event feedback, placement, reset/failure,
locale/view continuity, independent historical selection, keyboard/axe and live absence.
All 24 tasks are complete. [Follow-up evidence](explore-recap-verification.md) records
45 clean isolated checks and eight actual public mission/locale/viewport combinations.

Final frozen-source acceptance: **220 distinct cases verified** (215 quality/regression +
4 five-surface/native-zoom + 1 actual back-forward-cache), plus the real isolated OAuth/HAPI/
ePA journey. The initial cache-test load wait and corrected focused pass are documented.

| Requirement / scenarios                                                                                                                                                                                                                       | Implementation and verification                                                                                                                                                                                                                                                                  |
| --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| One header: all five surfaces; actual live design                                                                                                                                                                                             | `ApplicationHeader` composed once by App. `unified-shell`, `unified-visual`, unchanged `mission-control` geometry/contrast tests.                                                                                                                                                                |
| Official Yappai identity: source verification                                                                                                                                                                                                 | Locally vendored exact official website icon; SHA-256 `0b382fd3107c7fdadbe2483e47f87ec3c69c2558ef3aa24878b2f0ad4515aedd`. `unified-shell` asset/hash test.                                                                                                                                       |
| Context navigation: catalog/workspace; language retains run                                                                                                                                                                                   | Shared contextual header and existing view navigation. `unified-shell`, `mission-control`, `localization`, simulation runtime tests; real harness stable run after refresh/locale/view changes.                                                                                                  |
| Catalog actions: OAuth Simulation/Live; ePA/disabled live                                                                                                                                                                                     | `workspacePaths` and existing runtime guard. `mission-catalog`, `unified-catalog`, `mission-experience` keyboard/back-forward and static-build tests. No ePA live action or implicit execution.                                                                                                  |
| Catalog composition: desktop/mobile comparison                                                                                                                                                                                                | Original JPGs/hierarchy, equal card/action geometry, 48px buttons and 10px gap. `unified-catalog` geometry/axe/captures and protected artwork hashes.                                                                                                                                            |
| Truthful availability: introductory labels                                                                                                                                                                                                    | DE/EN simulation/live/concept labels derive from actual runtime availability. `unified-catalog` and localization resource tests.                                                                                                                                                                 |
| Accessible consistent visual experience: full matrix                                                                                                                                                                                          | `unified-visual` covers five surfaces in DE/EN at 1672/1585/390/320px plus actual native 100%/200% zoom. Existing live visual/accessibility/playback suites remain.                                                                                                                              |
| Execution URLs: legacy/current; invalid/conflicting; views/panels                                                                                                                                                                             | Pure `resolveMissionExecution` before mounting. `execution-selection`: duplicate/invalid fail closed, fixture precedence, ePA/disabled live denial, bare callback compatibility. Browser view/back-forward preservation.                                                                         |
| No backend work: unavailable services; real authenticated browser                                                                                                                                                                             | `simulation-browser-return` verifies actual `pageshow.persisted=true` with paused local                                                                                                                                                                                                          |
| state; `simulation-boundaries` blocks service traffic in anonymous/authenticated/pending contexts. Real-cookie `verifySimulationRuntime` runs both simulations with actual BFF cookies, asserts zero service requests and unchanged real run. |
| Explicit provenance: message/local; incompatible records                                                                                                                                                                                      | Strict simulation contract and presentation discriminator. `simulation-contract`, `simulation-presentation`, `oauth-adapter`: no real observer/timestamp/report, virtual offsets, no cross-kind rendering or raw fallback.                                                                       |
| Finite/disposable: repeat/reset; reload/departure                                                                                                                                                                                             | Two pure mission reducers retain one bounded prefix (OAuth at most 11, ePA at most 10 events). Reducer/runtime/boundary tests cover idempotence, reset generations, stale commands/timers, reload and mission switching.                                                                         |
| Playback versus execution: pause/step/replay/resource; motion/terminal                                                                                                                                                                        | Existing v2 controls with mission-owned progression. OAuth/ePA runtime and `simulation-boundaries`: Start paused, selection/replay add no events, explicit read boundary, reduced-motion manual steps, failure stops. Live `mission-playback` remains read-only.                                 |
| OAuth explanation: standard success; PKCE failure                                                                                                                                                                                             | Fixed Code/S256 journey without PAR, role/channel tests in `oauth-simulation`; bilingual runtime success/rejection tests. No usable protocol material is created.                                                                                                                                |
| Fictional resource: approved projection; missing permission                                                                                                                                                                                   | Local-only fixed Basic projection, no HAPI metadata/measurements. `oauth-simulation-runtime`, `simulation-boundaries` JSON/overview/metadata/clipboard tests; simulated 403 distinguished from session establishment.                                                                            |
| Conceptual ePA: PAR journey; PAR rejection                                                                                                                                                                                                    | `epa-simulation` and browser tests verify direct client-to-IdP PAR, separate browser channels and actor-local boundaries. No normative endpoints, real VAU exchange, FHIR/clinical response or conformance claim. Sources in [ePA learning notes](../../../docs/design/fixtures/epa-concept.md). |
| Mode authority: held live work; return from simulated success; logout cleanup                                                                                                                                                                 | Separate keyed controllers, existing live abort/ownership logic. `execution-isolation`, `simulation-boundaries`, live resource/runtime regressions and real-cookie harness prove no shared results/history/authority or implicit login/read/logout. Existing CSRF cleanup remains authoritative. |
| Preserve live security: real-component regressions                                                                                                                                                                                            | Disposable real Keycloak/BFF/HAPI plus actual Nginx/Traefik and normal TLS verification. Login/callback/refresh/read/Inspector/logout/history, HAPI 200/401/403, ownership, PKCE negatives, legacy ePA mandatory-PAR/browser login and isolated withdrawal rehearsal.                            |
| Localized safe content: all surfaces                                                                                                                                                                                                          | `localization-resources`, `localization`, both simulation runtime suites, native zoom/axe, strict DTO and disclosure tests. Literal identifiers stay unchanged; no browser tokens, session storage or real credentials. Real harness scans browser/server logs for its secret sentinels.         |

## Screenshot comparison

Authoritative reference: [actual released live v2 Explore](../mission-control-ux-v2/evidence/07-public-explore.png)
and the [approved reference contract](../../../docs/design/mission-control-v2/README.md).
The shared 58px desktop header, navy tokens, typography, sidebar, three-stage hierarchy,
Explorer, Inspector and live four-participant geometry remain. Intended changes are the exact
official icon, explicit execution selector, local scenario controls and simulation provenance.

Manual review caught and corrected the initial four-column assumption for five ePA actors.
Long translated actor labels wrap rather than shrinking. Diagram-local scrolling remains
available at narrow widths/zoom. Focus outlines in captures come from the keyboard checks.
The initially missing desktop catalog hero was an image-decode capture race; final capture
preparation waits for fonts/images, retaining original artwork/CSS.

Final selected captures and native-zoom readback are retained in `evidence/`; the full capture
matrix is reproducible with the documented Playwright command. Real screenshots use only
synthetic disposable accounts/data. No login/password screen or private environment is copied.

| Surface                  | DE desktop                                    | EN desktop                                    | EN 320px                                     | EN native 200%                                      |
| ------------------------ | --------------------------------------------- | --------------------------------------------- | -------------------------------------------- | --------------------------------------------------- |
| Catalog                  | [Capture](evidence/de-1672-catalog.png)       | [Capture](evidence/en-1672-catalog.png)       | [Capture](evidence/en-320-catalog.png)       | [Capture](evidence/native-en-200-catalog.png)       |
| OAuth Simulation Explore | [Capture](evidence/de-1672-oauth-explore.png) | [Capture](evidence/en-1672-oauth-explore.png) | [Capture](evidence/en-320-oauth-explore.png) | [Capture](evidence/native-en-200-oauth-explore.png) |
| OAuth Simulation Inspect | [Capture](evidence/de-1672-oauth-inspect.png) | [Capture](evidence/en-1672-oauth-inspect.png) | [Capture](evidence/en-320-oauth-inspect.png) | [Capture](evidence/native-en-200-oauth-inspect.png) |
| OAuth Live               | [Capture](evidence/de-1672-oauth-live.png)    | [Capture](evidence/en-1672-oauth-live.png)    | [Capture](evidence/en-320-oauth-live.png)    | [Capture](evidence/native-en-200-oauth-live.png)    |
| Conceptual ePA           | [Capture](evidence/de-1672-epa.png)           | [Capture](evidence/en-1672-epa.png)           | [Capture](evidence/en-320-epa.png)           | [Capture](evidence/native-en-200-epa.png)           |

Desktop Live screenshots in this table use validated browser API fixtures for visual
comparison; [real live-runtime evidence](evidence/real-runtime-results.json) and
[actual observed Inspector capture](evidence/mission-control-real-inspect.png) are separate.
The evidence directory also retains DE narrow/native and both 100% zoom readbacks.

## Boundaries and operational follow-ups

- These results do not deploy the new UI or attest a new public release. Existing public SPA,
  BFF, Keycloak, HAPI, PostgreSQL and routing remain outside this change's mutation scope.
- The real harness uses disposable Keycloak 26.8.2 `start-dev`/tmpfs and a private test CA;
  its historical `providerProductionGate` wording describes this test harness, not a change
  to the already deployed production-mode provider. No original provider/database volume is mounted.
- Privileged UFW rule ordering/duplicates/default policies/backup integrity remain the earlier
  explicit operational follow-up in [change 001 verification](../001-oidc-pkce/verification-report.md).
  This frontend change performs no firewall or administrator action.
- Closing protected-state comparison and any unrelated external container drift are recorded
  separately in implementation verification; no unrelated service is repaired or rolled back.
