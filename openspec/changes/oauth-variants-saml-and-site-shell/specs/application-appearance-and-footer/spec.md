# Application appearance and footer

## Purpose

Provide consistent source navigation, accessible appearance controls and factual operator
and browser-storage information across public learning pages and workspaces.

## ADDED Requirements

### Requirement: Source and theme controls are available application-wide
The header SHALL link to the Playground GitHub repository and offer an accessible
light/dark toggle alongside the existing locale selector. Dark SHALL remain the default;
only explicit preference changes SHALL persist, with storage failures handled safely.

#### Scenario: Switch appearance without changing execution
- **WHEN** a learner selects a theme, navigates or reloads
- **THEN** the chosen appearance persists where storage is available
- **AND** protocol state is neither reset nor executed by the theme control.

### Requirement: Footer exposes factual product and storage information
All pages SHALL include a localized footer with product/operator attribution, source,
provider imprint and privacy/storage information. Storage settings SHALL describe actual
essential cookies and explicit local preferences without fictional tracking switches.

#### Scenario: Read storage settings accessibly
- **WHEN** the learner opens storage settings
- **THEN** a keyboard-accessible dialog explains preferences, simulation memory and live
  HttpOnly session cookies, closes with Escape and restores the initiating control's focus.

### Requirement: Both themes preserve readable responsive content
Light and dark themes SHALL maintain readable controls, event content, diagram labels,
focus indicators and footer links in both languages at desktop, narrow and zoomed sizes.

#### Scenario: Inspect in either theme
- **WHEN** the learner switches themes in a workspace
- **THEN** the page, event recap and inspection remain readable without horizontal page
  overflow, losing selected events or disclosing credentials.
