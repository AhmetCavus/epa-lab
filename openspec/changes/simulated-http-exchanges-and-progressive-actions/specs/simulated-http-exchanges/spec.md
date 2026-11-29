## ADDED Requirements

### Requirement: The Code Flow simulation shows staged example HTTP content

The Code Flow simulation SHALL show the fictional token response at issuance. An explicit simulated resource fetch SHALL expose the illustrated BFF request headers and the matching simulated response status and JSON body. An attempt-specific inert access token label SHALL connect the two examples. Simulated content SHALL stay local to the simulation.

#### Scenario: Follow an allowed resource read

- **WHEN** the learner reaches token issuance
- **THEN** the example token response includes an inert access token label.
- **WHEN** the simulated session is established and the learner requests the resource
- **THEN** the illustrated Authorization header uses the same label and the response shows a fictional FHIR body.

#### Scenario: Follow a rejected or reset attempt

- **WHEN** code exchange is rejected or the learner resets the simulation
- **THEN** the resource action and any previous exchange are absent.
- **WHEN** a signed-in example lacks read permission
- **THEN** the illustrated response shows HTTP 403 and a fictional OperationOutcome JSON body.

### Requirement: Simulation actions communicate state and importance

The UI SHALL reveal resource navigation and controls only when the simulated Code Flow session is ready. Primary actions SHALL have larger targets and a visible glow. Secondary, ternary, positive and destructive or negative states SHALL use semantic colors and readable labels in both appearances.

#### Scenario: Open and progress the simulation

- **WHEN** the learner opens a fresh simulation
- **THEN** Start is prominent and resource access is absent
- **AND** the learner can still open Flow & Details and Inspect.
