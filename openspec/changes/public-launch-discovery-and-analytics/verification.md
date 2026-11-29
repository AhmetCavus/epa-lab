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
