# Station Battery Log

Record observed battery capacity in a bounded reversible history.

## Use

Import `@brajesh31-dev/nimbus-station-battery-log` from the GitHub Packages registry after release, then use `<nimbus-station-battery-log name="station-battery-log"></nimbus-station-battery-log>`. Standalone HTML demo is included.

## Behavior

82% initially; record valid integers 0–100; up to 6 readings; undo latest. The control participates in native form serialization, reset and disabled state. Keyboard controls use native inputs/buttons; motion respects reduced-motion preference. All data is manual/local, not live weather.
