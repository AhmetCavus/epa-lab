# Design

Public builds generate two crawler-readable HTML documents from the SPA's Vite entry. The
German catalog canonical remains /missions, with the same metadata at /. The OAuth selection
has its own canonical at /missions/oauth. Real navigation links and concise fallback content
are usable before JavaScript runs. The shared app mounts normally and retains explicit DE/EN
preferences. Workspace documents carry noindex, and unknown public routes return HTTP 404.
Existing ingress, provider, and API location rules remain authoritative.

The official yappai icons and existing horizon artwork provide the brand and social preview.
The publisher link points to the localized yappai service page. The actual application, its
protocol topics, and its simulation/live scope remain the focus of the catalog and metadata.

A fixed bottom consent bar appears on every measured page until the visitor chooses.
After explicit opt-in, the Playground loads the standard GA4 tag in the page. It sends one
page view per navigation for the catalog, OAuth selection, privacy page and known mission
workspaces, plus a `ui_click` event with the label of each clicked button or link. The page
location is set by the app from an allowlist: a workspace keeps only `execution` or `view`,
and the fixed LinkedIn launch campaign is kept when present. Withdrawal disables the tag and
removes its `_ga` cookies. Without a dedicated measurement ID the Playground serves no tag and
shows no consent banner.

The first design ran the tag in a sandboxed opaque-origin frame. In production testing,
gtag.js sent no hits from such a frame, so the owner chose the standard tag (2026-12-02).

## Measurement ID

The Playground uses its own GA4 web stream, `G-9KXXP418FN`, recorded in private `.env.live`
as `PLAYGROUND_GA_MEASUREMENT_ID` and passed as an image build argument.
