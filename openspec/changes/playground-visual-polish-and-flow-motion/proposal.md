# Playground visual polish and flow motion

**Approved scope:** the owner's facelift request and continuation cover this frontend iteration and its targeted publication under the standing workflow.

## Why

The OAuth selection gives every flow the same weight and presents duplicate Code Flow links. During simulation, changes to the recap are easy to miss. The detailed diagram stretches the arrowhead during playback.

## What changes

- Feature Authorization Code Flow and give it two clear navigation buttons for simulation and live demo.
- Define primary, secondary, ternary, positive and negative colors for both appearances.
- Show the current exchange or local check in the simulation recap.
- Draw correctly aligned playback arrows with a short signal moving from sender to receiver. Honor reduced motion.

## Capabilities

- New: `protocol-flow-presentation` covers visual feedback, channel direction and motion.
- This iteration extends the existing unarchived OAuth catalog and appearance contracts.

## Impact

The changes are confined to the Playground UI, its verification and the supporting design. Existing routes, event provenance, execution behavior and provider boundaries remain authoritative.
