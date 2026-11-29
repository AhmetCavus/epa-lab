# Verification and targeted public release — 2026-11-28

## Authorized scope and implementation

The owner explicitly requested proposal artifacts followed immediately by implementation,
without questions. The standing completed-iteration workflow includes verified targeted
publication. This change remains unarchived; deferred questions are in [design.md](design.md#open-questions).

The catalog now contains OAuth 2.0/OIDC, existing ePA/gematik and basic SAML. The new
`/missions/oauth` subpage contains Code, Device, Client Credentials, Refresh Token and
OIDC identity basics, in that order. Code's existing direct URL, simulation and enabled
live entry remain compatible. ePA behavior is preserved. The five new walkthroughs
(including SAML) are local-only, with finite success/rejection examples and the existing
Explore recap, Inspect and Flow playback. They expose learning outcomes rather than
FHIR/resource actions, and cannot enable a live adapter through crafted query parameters.

Assma's source/theme/footer pattern was inspected read-only and adapted to the existing
Playground design. Dark remains the default. Explicit theme persistence is guarded;
blocked storage, theme or locale changes do not interrupt an attempt. Footer information
covers actual local preferences, in-memory simulation and existing HttpOnly live cookies;
it introduces no tracking switch, backend service or fabricated legal promises.

## Local acceptance

- **239 tests passed, zero failed/skipped**, full SPA suite with two workers (3.4 minutes).
- `npm run build` passed (includes `tsc --noEmit`); `npm run typecheck` and
  `npm run format:check` passed. No independent lint script is configured.
- Ordinary/static and Docker `public-runtime` builds passed. Existing Zod annotation
  and Vite chunk-size warnings remain non-blocking; no dependency was added.
- Architecture, bilingual resource parity, strict projections, existing safe DTO/session/
  ownership/CSRF/resource boundaries, ePA, browser history and playback regressions pass.
- Every new lesson passes bounded success/rejection/reset/stale-attempt tests and DE/EN
  desktop-dark/mobile-light browser checks, with zero protocol-service requests.
- Both languages pass light catalog, subpage, privacy, Explore, Inspect, Flow and existing
  Code simulated resource-result accessibility checks at 1366px and 390px.
- Actual full Chromium native 100% and 200% zoom passes in both themes/locales. Recorded
  DPR is 1/2 with visualViewport scale 1, no CSS zoom and no page overflow. Native captures
  use the compositor, avoiding Playwright's CSS-clip artifact at native page zoom.
- Screenshot review corrected gradient backgrounds that automated contrast analysis
  could not assess. Legacy two-card navigation and footer-hidden geometry assertions
  were updated for the requested structure while preserving workspace width/fit checks.
  A modal test selector was narrowed to the initiating footer control to avoid matching
  the native dialog's closing button during its asynchronous close event.

[Machine-readable results](evidence/isolated-results.json),
[native DE geometry](evidence/isolated-native-zoom-de.json),
[native EN geometry](evidence/isolated-native-zoom-en.json).

Reproduction from `apps/playground`:

```sh
npm run build
npm run format:check
PLAYGROUND_NATIVE_CHROMIUM=/home/yappai/.cache/ms-playwright/chromium-1194/chrome-linux/chrome \
  npx --no-install playwright test --workers=2 --output=/tmp/epa-variants-final --reporter=list
```

A subsequent actual-public navigation check exposed inherited resource-focus styling
hiding the lesson tabs after Inspect → Explore. The final SPA limits that styling to
the existing resource-capable missions. Focused regression coverage now also navigates
all five rejected lessons into Flow in both languages/themes; **29 final focused regressions passed** (1.0 minute), including architecture,
localization, existing MissionControl, both-theme accessibility and native zoom.
One earlier isolated dev-page load timed out before its language control appeared;
the unchanged focused rerun passed. Results are in the machine-readable local record.

## Public release

The existing healthy `epa-lab-playground` now runs:

`sha256:34056c4e476cfdc802ac0d499f7bb61c0ac89bfbeeeabfdea5610d72bfc86b65`

The previous retained rollback image is:

`sha256:1a5ffcc2b923eecd8f03f0e9c3bef5d97ba58b0dec5b5ae113055694fbe6f15c`

Built with `docker build --target public-runtime --tag
epa-lab/playground:oauth-variants-20261128 apps/playground`. Updated only
`PUBLIC_PLAYGROUND_IMAGE` in private `.env.live`, retained mode 0600, validated the
existing host profile and reconciled only `playground` using `--no-deps --no-build
--pull never --wait`. The private playground orphan notice is expected; no orphan
removal was requested or performed.

[Preservation evidence](evidence/release-preservation.json) checks protected file hashes
and eight container identities/start times, including BFF, Keycloak, HAPI, PostgreSQL,
private SPA, Traefik and the shared/YappAI tunnels. They remain unchanged. Accounts,
credentials, provider policy, persistent data, routing and API exposure were not changed.

Actual public HTTPS browser acceptance **passed all 40 new-flow combinations**:
Device, Client Credentials, Refresh, OIDC identity and SAML × DE/EN × dark/light ×
1366px/390px. Each covers keyboard Start, Next recap, theme changes without lost progress,
success completion, Inspect event counts, Reset, rejection and visible Flow navigation.
Explore/Inspect/Flow axe scans and page-width checks pass. No protocol-service request
occurs during simulations; no page errors were observed.

The eight locale/theme/viewport combinations also pass the three-family catalog, five-choice
OAuth page, GitHub link, preserved Code URL/live link, Code/ePA simulation entry, footer,
privacy page and storage-dialog Escape/focus return. The existing live entry restores an
anonymous session and enables its original Start action. Only read-only session/history
requests occur there; no provider login, account credential or real resource action was
used in this frontend release acceptance. Existing authenticated runtime regressions pass
in the isolated suite, and protected backend identities/configuration remain unchanged.

The actual public bundle is `/assets/index-U0eSEUX7.js`.
[Public results](evidence/public-results.json) include the complete matrix.
Reviewed actual public captures include the [OAuth selection](evidence/public-de-dark-1366-oauth.png),
[light catalog](evidence/public-de-light-1366-catalog.png),
[mobile light Inspect](evidence/public-de-light-390-inspect.png) and
[mobile SAML Flow](evidence/public-de-light-390-saml.png).

The first public candidate revealed inherited resource-focus tab hiding after Inspect.
That was corrected, covered by the 29 final focused checks and republished only to the
same SPA before the full public matrix above. The final image and bundle supersede that
intermediate candidate; protected services stayed unchanged through both SPA reconciliations.

## Changed areas

- Catalog/route composition: `App`, `Catalog`, `OAuthVariants`, static mission registry,
  declaration fields and family-aware `WorkspaceFrame` links.
- Local lessons: mission-owned walkthrough contracts/declarations/reducer/hook, strict
  simulated projection allowlist, workspace composition and result/navigation rendering.
  Existing protocol-flow selection and playback are reused; no live transport was added.
- Shared appearance/footer: `useAppearance`, `SiteControls`, `SiteFooter`/privacy page,
  light CSS palette and matching DE/EN `common`/`mission` resources.
- Verification: new protocol/appearance suites and existing navigation/geometry tests
  adjusted for the requested family page and footer. Existing security assertions remain.
- Documentation: README/package guide, product and UX/visual documents, ADR-0004 storage
  extension, system context, approved OpenSpec artifacts and release/preservation evidence.

## Targeted rollback

Use the private backup at
`.local-backups/oauth-variants-saml-and-site-shell/release-20261128/env.live` to recover
the previous `PUBLIC_PLAYGROUND_IMAGE` only. Preserve all other current environment
values and file mode 0600; validate the host Compose profile, then run the same
`up -d --no-deps --no-build --pull never --wait playground` command. Recheck public
Code/ePA entry and service preservation. No database, provider, volume or unrelated
service rollback is part of this procedure. The old image is retained; rollback was
prepared and not executed because the rollout is healthy.
