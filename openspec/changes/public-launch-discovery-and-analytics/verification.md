# Public launch verification

The Playground serves the official yappai favicon, touch icon and existing brand mark.
The 1200 × 627 LinkedIn card uses the approved catalog artwork. The catalog and OAuth
selection deliver initial HTML with real links, canonical metadata, Open Graph tags and
publisher structured data. The public sitemap lists those two canonical URLs. Crawler
guidance, the concise project summary and the assets serve their actual content types.
Workspace HTML carries noindex, and the unknown-route sample returns HTTP 404.

## Verification

- Production and public image builds, TypeScript, Playground formatting, Nginx syntax,
  strict OpenSpec and all 52 focused tests passed.
- Three public fetches with LinkedIn, Googlebot and OAI-SearchBot user-agent strings
  returned the expected documents. The public pages worked with JavaScript disabled.
  Browser checks verified the link preview dimensions, live and simulation navigation,
  localized publisher links and accessibility on German desktop and English mobile.
- The configured test build passed bilingual opt-in, denial, withdrawal, sanitized
  LinkedIn campaign context and opaque-origin checks using an intercepted Google tag.
  Public browsing generated zero analytics requests. GA4 production collection and
  Realtime verification await a dedicated Playground measurement ID.
- Repository-wide lint still reports three pre-existing unsafe `any` diagnostics in
  `services/auth-client/test/standard-browser.http.spec.ts`.

[Public results](evidence/public-results.json), [analytics fixture results](evidence/analytics-fixture-results.json),
[LinkedIn image requirements](https://www.linkedin.com/help/linkedin/answer/a521928),
[Google's JavaScript SEO guidance](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics),
and [Google's consent mode documentation](https://developers.google.com/tag-platform/security/concepts/consent-mode).

## Release and recovery

The public image is `sha256:19ec28877d61bc1da8de27f7c0c9c7f3db85c756ca66e3198d965083fb06d1f2`
with bundle `/assets/index-CWVrTSlM.js`. The existing host profile reconciled only
`epa-lab-playground` after its image-pin update. The preservation comparison covers
the backend, provider, database, private Playground and ingress services/configuration.

To recover the previous release, restore the previous `PUBLIC_PLAYGROUND_IMAGE` pin from
the private backup recorded in the preservation evidence and reconcile `playground` with
`--no-deps --no-build --pull never --wait`. [Release preservation](evidence/release-preservation.json).

## Publisher name update

The README, catalog title, share preview and crawler summary use yappai as the publisher
name. Service descriptions and structured location data still identify Duisburg.

The public SPA runs `sha256:feacb3a5f63d15f34267aef2e736dd85e3ce7ab5fca7ded936ddd3b44e8b32c0`.
All 21 focused localization checks passed. Public verification confirmed the updated
German and English title, share metadata, preview image and crawler summary.
[Release preservation](evidence/brand-wording-preservation.json).

## GA4 activation (2026-12-02)

The owner supplied the dedicated measurement ID `G-9KXXP418FN`. It is recorded in private
`.env.live` as `PLAYGROUND_GA_MEASUREMENT_ID` and passed as the image build argument.

Real-tag testing showed that gtag.js sends no hits from the sandboxed opaque-origin frame;
the earlier fixture check had intercepted the tag. At the owner's request ("just page visits
and some clicks") the consent-gated standard tag now loads in the page. It sends one page
view per navigation for the catalog, OAuth selection, privacy page and known workspaces
(mission and mode only), plus `ui_click` events for buttons and links.

- TypeScript, formatting, strict OpenSpec and the full Playground suite (232 passed,
  7 skipped) passed.
- Actual public browser check: no Google request before consent. After consent there was one
  page view per page with the allowlisted location, and click events carried labels and link
  targets. A synthetic `code`/`state` query was not sent. The BFF callback returns to the
  clean `/missions/oauth-oidc/workspace` URL.

The public SPA is `sha256:c05a1e126e36be63218652045fbb848557257a748d26762acf4b2beec2df9940`.
Only `PUBLIC_PLAYGROUND_IMAGE` (plus the new ID entry) and `epa-lab-playground` changed.
To recover the pre-analytics release, restore `.env.live` from the private backup
`.local-backups/playground-ga4/release-20261202172200` and reconcile `playground` with `--no-deps --no-build --pull never --wait`.

Follow-up: the consent banner sat above the viewport because the initial focus on the main
content scrolled past it. It is now a fixed bottom bar on every measured page, including
workspaces, and its intro mentions page views and clicks. The full suite passed again, and the
public desktop and mobile checks show the banner in view on the catalog and the workspace.
