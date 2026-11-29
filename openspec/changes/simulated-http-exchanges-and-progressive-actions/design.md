# Design

The OAuth simulation projects a deterministic demo label for each in-memory attempt. The token response and simulated Authorization header share that label. The label is plain sample text with a demo-only prefix, has no signature or credentials, and never crosses a network boundary. The response viewer uses the local Basic example for allowed reads and a bounded fictional OperationOutcome for denied ones. Production response decoding and safe evidence retain their existing contracts.

The latest token response step shows its example JSON beside the narration. Selecting that revealed event in Flow & Details also displays the example. Resource navigation and controls appear after a simulated session is established. Before that, Flow & Details and Inspect remain available. The request and resource response appear after an explicit fetch. Reset clears those artifacts. PKCE rejection never reaches the resource phase.

The existing theme provides cyan/blue primary emphasis, blue secondary controls, violet ternary navigation, green success and rose destructive/negative actions. Larger enabled primary actions use a static glow and a stronger hover/focus treatment. Both appearances retain visible focus and reduced motion support.
