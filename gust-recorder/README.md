# Gust Recorder

Record up to eight manually observed wind speeds, then display the largest.

## Use

Import `@brajesh31-dev/nimbus-gust-recorder` from the GitHub Packages registry after release, then use `<nimbus-gust-recorder name="gust-recorder"></nimbus-gust-recorder>`. Standalone HTML demo is included.

## Behavior

Empty record initially; undo removes the last sample. The control participates in native form serialization, reset and disabled state. Keyboard controls use native inputs/buttons; motion respects reduced-motion preference. All data is manual/local, not live weather.
