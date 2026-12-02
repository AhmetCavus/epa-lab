## ADDED Requirements

### Requirement: Public project discovery

The public catalog and OAuth selection SHALL return readable HTML, canonical URLs, publisher
information and a valid branded social preview on the initial HTTP response.

#### Scenario: LinkedIn or a search crawler fetches the catalog

- **WHEN** a client requests the public site without running JavaScript
- **THEN** the response identifies the Auth Protocol Playground, its publisher yappai, and the available protocol topics
- **AND** the publisher's structured location data identifies Duisburg
- **AND** it contains working discovery links and an absolute Open Graph image
- **AND** the sitemap lists the catalog and OAuth selection canonical URLs

### Requirement: Optional site analytics

The Playground SHALL use a dedicated GA4 measurement ID and explicit, revocable consent before
loading the standard Google tag. It measures page views and button/link clicks.

#### Scenario: Analytics is declined or unavailable

- **WHEN** there is no configured measurement ID or the visitor has declined or withdrawn consent
- **THEN** the app does not initialize a Google tag

#### Scenario: Analytics is accepted

- **WHEN** the catalog, OAuth selection, privacy page or a known mission workspace is viewed with consent
- **THEN** the app sends one page view with an allowlisted path; a workspace keeps only its mission and mode
- **AND** button and link clicks send their visible label and, for links, the target path or host
- **AND** no OAuth parameter, token or workspace content is sent
