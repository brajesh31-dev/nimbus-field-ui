# Wind Rose Tally

Accumulate direction counts and identify all tied dominant directions.

## Use

Import `@brajesh31-dev/nimbus-wind-rose-tally` from the GitHub Packages registry after release, then use `<nimbus-wind-rose-tally name="wind-rose-tally"></nimbus-wind-rose-tally>`. Standalone HTML demo is included.

## Behavior

Eight zero counts at reset; undo restores the prior tally. The control participates in native form serialization, reset and disabled state. Keyboard controls use native inputs/buttons; motion respects reduced-motion preference. All data is manual/local, not live weather.
