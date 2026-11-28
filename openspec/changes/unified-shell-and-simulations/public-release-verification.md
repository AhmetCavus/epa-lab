# Unified shell and simulations — public release

**Latest follow-up, 2026-11-18:** Explore now displays the latest simulated event recap
between its overview and resource section. The verified current SPA image is
`sha256:1a5ffcc2b923eecd8f03f0e9c3bef5d97ba58b0dec5b5ae113055694fbe6f15c`.
See [follow-up verification](explore-recap-verification.md) for actual public checks
and rollback to the initial unified-shell release recorded below.

Verified on 2026-11-18 at <https://auth-playground.yappai.de/missions>.

The owner clarified the expected workflow: “After each iteration, I deploy and see the
latest stuff.” Completed, verified, approved application iterations include targeted
deployment and an actual public check. This release publishes the existing verified SPA;
it does not introduce new implementation scope or archive a change.

## Released application

- SPA: `sha256:22092c0ba2cc60180d687ca7f932fc503908b5abb8456c3d1b0e8f32989b9442`,
  the exact image used by the successful isolated real-runtime acceptance.
- BFF remains `sha256:2fa9fc60dba79a2f1e6846087da00c6cf87e1a0fd6e7bee045624e76d91f6e4c`.
- Actual public document now loads `/assets/index-rwzC8kaU.js`.

Only `PUBLIC_PLAYGROUND_IMAGE` in private `.env.live` changed, followed by:

```sh
docker compose --env-file .env.live -f infrastructure/docker-compose.host.yml \
  up -d --no-deps --no-build --pull never --wait --wait-timeout 120 playground
```

The existing container is healthy and `nginx -t` passes. The overview now uses the same
single header as workspaces, including the official local icon. OAuth offers explicit
simulation and live actions; ePA offers conceptual simulation only. The preserved catalog
artwork remains, while the header and entry actions reflect the completed iteration.

## Actual public verification

[Browser results](evidence/public-release-results.json) cover German and English at
1366px and 390px, using fresh browser contexts against public HTTPS:

- Root redirects to the catalog; exactly one shared header and language selector render.
- Correct simulation/live catalog actions and destinations, local official icon and new
  release bundle load. Catalog has no page horizontal overflow.
- OAuth simulation progresses through authorization and an explicit fictional resource
  result, then displays eleven simulated events in Inspect.
- Conceptual ePA simulation starts and advances with the same header.
- Catalog and both simulations generate **zero service requests**.
- Existing live OAuth entry restores its actual anonymous BFF session and enables login.
  No live login, resource request, logout or owner-account operation is executed.
- Eight axe scans pass: catalog and OAuth simulation Inspect in each locale/viewport,
  covering WCAG 2 A/AA, 2.1 AA and 2.2 AA tags. No browser script errors occur.

Actual public captures: [DE desktop](evidence/public-de-1366-catalog.png),
[DE mobile](evidence/public-de-390-catalog.png),
[EN desktop](evidence/public-en-1366-catalog.png),
[EN mobile](evidence/public-en-390-catalog.png).

These public checks supplement the [220-case isolated acceptance](implementation-verification.md)
and exact-image real-component login/resource/logout evidence; they do not claim a new
authenticated live journey, native-zoom rerun or production certification.

## Preservation and recovery

[Preservation results](evidence/public-release-preservation.json) confirm `.env.live`
differs only in its SPA image pin and remains 0600. All seven checked protected files,
including other environment inputs, Compose overlays and hosting manifest, retain their
hashes. BFF, Keycloak, HAPI, PostgreSQL and private Playground identities remain unchanged.
No database, credential, account, provider policy, route or volume was modified.

Of 56 untargeted container records, 55 match exactly. The unrelated `yunome-server`
keeps its container ID, image, mounts and networks but has a later start time; it restarted
outside the one-service Compose operation. Its cause was not investigated and no action
targeted that service. This is recorded separately from the release's mutations.

The exact previous SPA is
`sha256:63a47c160089c20a7cf0927c51a38811618e187d1189475214972296d08a2aa7`.
A private 0600 environment backup and sanitized preservation records remain under ignored
`.local-backups/unified-shell-and-simulations/public-release-20261118-i1uyz5u2` (0700).
Targeted recovery restores only the previous `PUBLIC_PLAYGROUND_IMAGE` and recreates only
`playground` with the same bounded command. No failure or rollback was required.
