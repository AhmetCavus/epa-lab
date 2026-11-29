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

### Requirement: Optional discovery analytics

The Playground SHALL use a dedicated GA4 measurement ID and explicit, revocable consent before
initializing analytics. The analytics tag SHALL run in an isolated frame on discovery pages.

#### Scenario: Analytics is declined or unavailable

- **WHEN** there is no configured measurement ID or the visitor has declined or withdrawn consent
- **THEN** the app does not initialize a Google tag

#### Scenario: Analytics is accepted

- **WHEN** a configured public discovery page is viewed with analytics consent
- **THEN** the app sends only the approved discovery page view context from a sandboxed frame
- **AND** entering an interactive workspace removes the analytics frame
