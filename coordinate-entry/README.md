# Coordinate Entry

Validate decimal latitude and longitude before applying a local marker.

## Use

Import `@brajesh31-dev/nimbus-coordinate-entry` from the GitHub Packages registry after release, then use `<nimbus-coordinate-entry name="coordinate-entry"></nimbus-coordinate-entry>`. Standalone HTML demo is included.

## Behavior

Draft and applied coordinates are separate; invalid latitude or longitude never changes the marker. Apply and discard are reversible. The control participates in native form serialization, reset and disabled state. Keyboard controls use native inputs/buttons; motion respects reduced-motion preference. All data is manual/local, not live weather.
