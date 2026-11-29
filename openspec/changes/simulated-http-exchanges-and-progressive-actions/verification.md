# Verification

Code Flow presents a JSON token response at issuance. The displayed access token is an
opaque demo label tied to the in-memory attempt. The simulated BFF request repeats that
label in the Authorization header. The local response viewer shows the fictional Basic
document for HTTP 200 and a fictional OperationOutcome for HTTP 403. On reset the
request, result and token samples disappear.

The resource action and navigation remain absent until the simulated session is ready.
Flow & Details can revisit the token response. The semantic palette gives prominent
simulation actions a larger target and a static glow, gives Reset a destructive style
and distinguishes allowed and denied responses.

## Local checks

The ordinary production build, public image build, TypeScript, Prettier and strict
OpenSpec validation passed. The initial broad suite reported 236 passes. It reported one
assertion about a repeated development session read, one assertion about the playback
boundary after selecting a historical event, and one timeout loading the live Code
workspace after switching missions. All 40 tests passed in the final focused run, including those three cases. The first two assertions now test the intended boundaries, including
only read-only session restoration and a disabled Next action at the final event.

The final desktop dark and 320px mobile light reviews passed the role, contrast,
horizontal overflow, progression, reset, and synthetic response checks.

## Release and recovery

The release uses the existing public SPA service and host Compose profile. Restore the
previous `PUBLIC_PLAYGROUND_IMAGE` from the private backup in the preservation record and
reconcile `playground` with `--no-deps --no-build --pull never --wait` to recover the previous
release.

The healthy new public SPA image is `sha256:ed3b8630684506e481e2e131c15aedcdefd7be5de4b261107f49089ebc93e662` with bundle `/assets/index-BCSoaBOl.js`.
All four actual public checks passed across German and English, dark desktop and light
mobile. They checked token issuance, the matching client header, complete 200 and 403
bodies, the initial and reset reveal boundaries, the larger primary action, reduced
motion and accessibility. Simulation made zero service requests. The live route
restored its anonymous session without displaying example HTTP data.

[Public results](evidence/public-results.json), [allowed exchange](evidence/en-dark-1366-exchange.png),
[denied exchange](evidence/de-light-390-denied.png) and [release preservation](evidence/release-preservation.json).
The preservation comparison covers the existing backend, provider, database, private
SPA and ingress services and their configuration.

## All-mission scenario narration

The bilingual recap, status and Inspector copy describe what participants do and what
each request returns. Mode badges, example HTTP labels and virtual evidence still show
the source. The ePA scenario ends at the VAU boundary. The change uses the existing
events and execution logic.

The production build, public image build, TypeScript, Playground formatting and strict
OpenSpec validation passed. All 60 focused tests passed after the ePA result assertion
was updated for the revised conceptual label. Repository-wide lint still reports three
existing unsafe `any` errors in `services/auth-client/test/standard-browser.http.spec.ts`.

The public SPA runs `sha256:2475c10b766c6685ca3982383c9592581064ff69ab88d993081442a5cb2304f5`
with bundle `/assets/index-BeN46F7s.js`. The browser replay covered all 61 event texts
and all 15 scenario paths in each locale. German used dark desktop at 1366px and English
used light mobile at 390px. Recap labels, Inspector provenance, accessibility and
anonymous live-session restoration passed. Simulations made zero service requests.

Restore the prior SPA image through the private pin backup and the same targeted Compose
command described above. [Public results](evidence/narration-public-results.json) and
[release preservation](evidence/narration-preservation.json).
