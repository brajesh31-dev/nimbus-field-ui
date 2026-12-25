# Field Pack Capacity

Allocate equipment by mass while respecting the entered pack limit.

## Use

Import `@brajesh31-dev/nimbus-field-pack-capacity` from the GitHub Packages registry after release, then use `<nimbus-field-pack-capacity name="field-pack-capacity"></nimbus-field-pack-capacity>`. Standalone HTML demo is included.

## Behavior

Mass is computed from counts and explicit per-item weights. 3000g limit, 12 per item cap; undo restores previous counts. The control participates in native form serialization, reset and disabled state. Keyboard controls use native inputs/buttons; motion respects reduced-motion preference. All data is manual/local, not live weather.
