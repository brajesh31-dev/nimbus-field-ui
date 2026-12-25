# Instrument Search

Search and filter a real subset of instrument names.

## Use

Import `@brajesh31-dev/nimbus-instrument-search` from the GitHub Packages registry after release, then use `<nimbus-instrument-search name="instrument-search"></nimbus-instrument-search>`. Standalone HTML demo is included.

## Behavior

Five known kit component names are searched case-insensitively, intersected with selected group; clear restores all. The control participates in native form serialization, reset and disabled state. Keyboard controls use native inputs/buttons; motion respects reduced-motion preference. All data is manual/local, not live weather.
