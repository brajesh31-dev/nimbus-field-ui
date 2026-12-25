# Local Chart Range

Constrain sample indices and compute a mean excluding missing data.

## Use

Import `@brajesh31-dev/nimbus-local-chart-range` from the GitHub Packages registry after release, then use `<nimbus-local-chart-range name="local-chart-range"></nimbus-local-chart-range>`. Standalone HTML demo is included.

## Behavior

Limits never cross; visible samples preserve nulls and a window with no observations returns null mean. The control participates in native form serialization, reset and disabled state. Keyboard controls use native inputs/buttons; motion respects reduced-motion preference. All data is manual/local, not live weather.
