# Visual polish verification

The OAuth selection features Code Flow, with direct simulation and live-demo buttons. The four other OAuth lessons each retain their simulation entry. The five semantic color roles have separate dark and light values. Both the compact recap and the full diagram show the actors involved in each step. Message signals travel in the represented direction. Local checks show actor emphasis. Reduced motion keeps the states readable and manual controls available.

The local browser review covers Code Flow, Device Flow, arrow playback, reduced motion and keyboard access in German dark desktop and English light mobile. The ordinary production build, public image build, TypeScript and Prettier checks pass. Strict OpenSpec validation passes.

The full suite reported 237 passes. One development run captured two read-only session requests in the live-entry case. An English appearance case timed out before finding the language selector. All 40 tests in the final focused run passed, including both cases above. This run also covers both themes, reduced motion, step direction, reset and 100% / 200% native browser zoom.

## Deployment

Only the existing public Playground service is in scope for this release. The private backup identified in the preservation evidence holds the previous SPA image pin. Recovery consists of restoring that pin and reconciling the existing `playground` service through `infrastructure/docker-compose.host.yml` with `--no-deps --no-build --pull never --wait`.

The public SPA is healthy on image `sha256:1ed7f924fc3735a2e07bef4c4684973accc18c898094ea5ba1ff9252e15e79da` and serves `/assets/index-J_imD5vj.js`. The eight public browser combinations passed across German and English, dark and light, and desktop and mobile. Each case verified the two Code Flow choices, active actor feedback, the compact signal, animated playback, a readable exchange caption, reduced motion and accessibility. All simulation cases made zero protocol service calls. The live entry loaded the anonymous session.

The rollout updated only the SPA image pin and the existing Playground container. The [preservation record](evidence/release-preservation.json) records the private backup and protected service identities. [Public results](evidence/browser-results.json), [OAuth page capture](evidence/de-dark-1366-oauth.png), [mobile Details capture](evidence/en-light-390-details.png).

## PKCE wording follow-up

The public recap and explanations now use PKCE in German and English. The Inspector
still shows the literal method `S256` under Safe evidence. The production build and nine
focused checks passed. Public browser checks verified the new recap text, the original
evidence value and zero protocol service requests in both languages. The current public
image is `sha256:3155a36eaa1ff0aa7337a935ad18eb064b8d0b69968912fcc405fd0b80b945cb` with bundle `/assets/index-CPGf272f.js`.
[Follow-up preservation and rollback reference](evidence/pkce-copy-preservation.json).

## Code Flow scenario narration

The simulated Code Flow steps now describe the actions in the scenario in the present
tense. Keycloak verifies the example user’s identity as an actor-local step. Existing
simulation badges and event provenance identify the run. The production build, formatting
and 13 focused tests passed. Both public languages passed the identity check, successful
resource access, rejection and Inspector evidence checks, with zero protocol service
requests during simulation. The current public image is `sha256:c669b55f1597f6b2365d12f2c199283fc9f29b2cf74b079836f7c5472a276615` with bundle
`/assets/index-C9jeay2J.js`. [Preservation and rollback reference](evidence/oauth-scenario-copy-preservation.json).
