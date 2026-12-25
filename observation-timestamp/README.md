# Observation Timestamp

Validate a local date and time with an explicitly selected UTC offset.

## Use

Import `@brajesh31-dev/nimbus-observation-timestamp` from the GitHub Packages registry after release, then use `<nimbus-observation-timestamp name="observation-timestamp"></nimbus-observation-timestamp>`. Standalone HTML demo is included.

## Behavior

Draft and applied timestamp stay separate. UTC is computed from the selected fixed offset, not the device timezone. The control participates in native form serialization, reset and disabled state. Keyboard controls use native inputs/buttons; motion respects reduced-motion preference. All data is manual/local, not live weather.
