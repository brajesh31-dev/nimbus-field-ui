# Observation Note

Edit, save, discard and undo independent local observation notes.

## Use

Import `@brajesh31-dev/nimbus-observation-note` from the GitHub Packages registry after release, then use `<nimbus-observation-note name="observation-note"></nimbus-observation-note>`. Standalone HTML demo is included.

## Behavior

A bounded 240-character draft never changes the saved value until applied. Undo restores the exact previous note. The control participates in native form serialization, reset and disabled state. Keyboard controls use native inputs/buttons; motion respects reduced-motion preference. All data is manual/local, not live weather.
