# Explore simulation recap — verified and deployed

Owner request, 2026-11-18: show event feedback after Start/Next Step between
“Simulierter Ablauf” and “Synthetischen Ressourcenabruf simulieren”. Tasks 7.1/7.2
extend the existing approved change and completed-iteration deployment workflow.

## Result

Explore displays a compact latest-simulated-step panel with the existing localized event
title, summary and sequence. Both mission simulations reuse their own safe event content.
The recap follows the latest revealed event, independently of historical selection in
Inspect/Flow. It updates after Start, Step and the explicit local resource action;
Reset clears stale feedback to idle guidance. A persistent polite atomic status region
announces changes without moving keyboard focus. Live execution has no simulation recap.

## Isolated verification

SPA typecheck, ordinary build and public-runtime Docker build pass. Application formatting
and whitespace checks pass. The final persistent-session command exits 0 with **45/45**
tests passing and no skips:

```sh
# From apps/playground; the test setup owns only its loopback previews.
PLAYGROUND_NATIVE_CHROMIUM=/home/yappai/.cache/ms-playwright/chromium-1194/chrome-linux/chrome \
npx --no-install playwright test tests/simulation-recap.spec.ts tests/architecture.spec.ts \
  tests/localization-resources.spec.ts tests/oauth-simulation-runtime.spec.ts \
  tests/epa-simulation-runtime.spec.ts tests/mission-resource.spec.ts \
  tests/unified-visual.spec.ts --workers=2 --output=/tmp/epa-explore-recap-verified
```

Coverage includes both missions/locales, desktop/mobile feedback and exact order, resource
completion, simulated rejection, reset, historical selection and locale continuity,
keyboard focus, zero simulation service traffic, architecture/localization contracts,
unchanged live-resource boundaries, five-surface responsive/axe checks and actual native
100%/200% browser zoom. No CSS zoom substitutes for native browser zoom.

Initial test setup lacked Node's JSON import attribute and then waited for an advance
button that correctly disappears at the resource boundary. Both harness issues were
corrected without weakening behavior assertions. A later non-PTY run reported 41 passes
but ended with process exit 143; it is not the clean acceptance run. The final PTY run
above completed with 45 passes and exit 0. Source compilation still reports the existing
Rollup annotation and large-chunk notices; dependencies were not changed.

## Public release and checks

The reviewed public-runtime image is
`sha256:1a5ffcc2b923eecd8f03f0e9c3bef5d97ba58b0dec5b5ae113055694fbe6f15c`.
It was built from the verified frontend source and deployed through the existing host
Compose profile by changing only `PUBLIC_PLAYGROUND_IMAGE` and recreating `playground`
with `--no-deps --no-build --pull never --wait`. It serves `/assets/index-CJaRObjK.js`.

[Actual public browser results](evidence/explore-recap-public-results.json) pass for
OAuth and conceptual ePA, DE/EN, each at 1366px and 390px: Start and keyboard Next Step
show the correct distinct event content, the recap sits between overview and resource,
focus stays on the action, Reset clears it, and page reflow/axe have no violations.
Every simulation combination makes zero service requests and has no script errors.
The live OAuth entry restores the actual anonymous BFF session with no simulation recap;
no real login or resource operation was performed in this release check.

Public captures: [DE desktop](evidence/recap-public-de-1366.png),
[DE mobile](evidence/recap-public-de-390.png),
[EN desktop](evidence/recap-public-en-1366.png),
[EN mobile](evidence/recap-public-en-390.png).

[Preservation evidence](evidence/explore-recap-preservation.json) confirms all seven
checked protected environment/Compose/hosting files are unchanged, `.env.live` remains
0600 and differs only in its SPA pin. BFF, Keycloak, HAPI, PostgreSQL, private Playground
and shared Traefik retain their exact container IDs, images and start times. No backend,
provider, account, policy, database, volume or public routing change was made.

The ignored private backup directory is
`.local-backups/unified-shell-and-simulations/explore-recap-20261118-d_sktaeh` (0700;
environment backup 0600). Targeted recovery restores only the previous SPA pin
`sha256:22092c0ba2cc60180d687ca7f932fc503908b5abb8456c3d1b0e8f32989b9442` and
recreates only `playground`. No rollback or archive was performed.
