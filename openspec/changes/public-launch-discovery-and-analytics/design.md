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

The Rosegarden reference loads a Google tag dynamically and sends explicit GA4 page views.
The Playground loads its optional tag only after explicit opt-in on the catalog or OAuth
selection. A sandboxed frame has an opaque origin, with no same-origin or top-navigation
permission. Its page measurements contain allowlisted discovery URLs and a fixed LinkedIn
launch campaign when present. Workspace context and raw URL parameters are excluded.
The frame is removed on rejection, withdrawal or departure from the discovery routes.
Without a dedicated measurement ID the Playground serves no tag and shows no consent banner.

## Open decision

Production analytics activation requires the Playground's own GA4 web-stream measurement ID.
A separate property or stream avoids attributing these visits to Rosegarden.
