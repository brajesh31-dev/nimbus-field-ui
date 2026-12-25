# Pressure Calibration

Apply a bounded manual offset to a recorded pressure reading.

## Use

Import `@brajesh31-dev/nimbus-pressure-calibration` from the GitHub Packages registry after release, then use `<nimbus-pressure-calibration name="pressure-calibration"></nimbus-pressure-calibration>`. Standalone HTML demo is included.

## Behavior

Raw 1013 hPa and zero correction on reset. The control participates in native form serialization, reset and disabled state. Keyboard controls use native inputs/buttons; motion respects reduced-motion preference. All data is manual/local, not live weather.
