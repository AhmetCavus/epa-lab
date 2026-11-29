## ADDED Requirements

### Requirement: OAuth selection distinguishes Code Flow from local lessons

The OAuth selection SHALL feature the Code Flow with a primary simulation action and a secondary live-demo action. Live availability SHALL follow the existing runtime guard. Each additional lesson SHALL retain its local simulation entry.

#### Scenario: Choose an execution mode

- **GIVEN** the OAuth selection is open
- **WHEN** the learner chooses one of the two Code Flow actions
- **THEN** the existing workspace opens in the selected mode without automatically starting execution.

### Requirement: Flow motion follows the selected interaction

The simulation recap SHALL show the latest revealed interaction. Details SHALL follow the selected event. Message arrows SHALL indicate actual direction between participant lanes. Actor-local steps SHALL appear without a message arrow. Both views SHALL provide readable labels and honor reduced motion.

#### Scenario: Step through a simulation

- **WHEN** the learner starts or advances the example
- **THEN** the recap shows the participants and channel of the new step
- **AND** the message receives one brief directional animation when motion is enabled
- **AND** reset clears the step presentation.

#### Scenario: Play recorded details

- **WHEN** the learner plays the details view
- **THEN** the stable arrow and finite leading signal stay aligned as the selected event changes
- **AND** presentation does not initiate a live operation.

### Requirement: Colors communicate semantic roles

Both supported themes SHALL define primary, secondary, ternary, positive and negative presentation colors. Outcome text SHALL remain visible independently of color.

#### Scenario: Read a rejected example

- **WHEN** the learner reaches a simulated rejection
- **THEN** its negative presentation accompanies an explicit readable rejection label.
