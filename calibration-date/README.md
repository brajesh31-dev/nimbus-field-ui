# Calibration Date

Stamp a validated calendar date, with independent draft and undo.

## Use

Import `@brajesh31-dev/nimbus-calibration-date` from the GitHub Packages registry after release, then use `<nimbus-calibration-date name="calibration-date"></nimbus-calibration-date>`. Standalone HTML demo is included.

## Behavior

Date-only ISO values from 2000 to 2099; stamp, undo and discard preserve the applied date. The control participates in native form serialization, reset and disabled state. Keyboard controls use native inputs/buttons; motion respects reduced-motion preference. All data is manual/local, not live weather.
