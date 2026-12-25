# Inspection Sequence

Reorder actual inspection tasks using drag or move buttons.

## Use

Import `@brajesh31-dev/nimbus-inspection-sequence` from the GitHub Packages registry after release, then use `<nimbus-inspection-sequence name="inspection-sequence"></nimbus-inspection-sequence>`. Standalone HTML demo is included.

## Behavior

All four tasks are conserved; undo restores the previous order and reset returns to baseline. The control participates in native form serialization, reset and disabled state. Keyboard controls use native inputs/buttons; motion respects reduced-motion preference. All data is manual/local, not live weather.
