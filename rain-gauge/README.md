# Rain Gauge

Accumulate measured rain, undo corrections, or empty the gauge.

## Use

Import `@brajesh31-dev/nimbus-rain-gauge` from the GitHub Packages registry after release, then use `<nimbus-rain-gauge name="rain-gauge"></nimbus-rain-gauge>`. Standalone HTML demo is included.

## Behavior

Zero mm at reset. Maximum 50 mm. The control participates in native form serialization, reset and disabled state. Keyboard controls use native inputs/buttons; motion respects reduced-motion preference. All data is manual/local, not live weather.
