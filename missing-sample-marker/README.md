# Missing Sample Marker

Mark absent samples explicitly while preserving actual zero values.

## Use

Import `@brajesh31-dev/nimbus-missing-sample-marker` from the GitHub Packages registry after release, then use `<nimbus-missing-sample-marker name="missing-sample-marker"></nimbus-missing-sample-marker>`. Standalone HTML demo is included.

## Behavior

Missing observations serialize as null, mean excludes only null, and original values can be restored. The control participates in native form serialization, reset and disabled state. Keyboard controls use native inputs/buttons; motion respects reduced-motion preference. All data is manual/local, not live weather.
