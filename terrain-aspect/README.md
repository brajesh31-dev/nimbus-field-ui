# Terrain Aspect

Record a manual compass bearing with a reversible pointer.

## Use

Import `@brajesh31-dev/nimbus-terrain-aspect` from the GitHub Packages registry after release, then use `<nimbus-terrain-aspect name="terrain-aspect"></nimbus-terrain-aspect>`. Standalone HTML demo is included.

## Behavior

135° SE initially. Bearing wraps around 360°; opposite adds 180°. The control participates in native form serialization, reset and disabled state. Keyboard controls use native inputs/buttons; motion respects reduced-motion preference. All data is manual/local, not live weather.
