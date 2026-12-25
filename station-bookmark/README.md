# Station Bookmark

Save independent local station bookmarks using physical ribbon markers.

## Use

Import `@brajesh31-dev/nimbus-station-bookmark` from the GitHub Packages registry after release, then use `<nimbus-station-bookmark name="station-bookmark"></nimbus-station-bookmark>`. Standalone HTML demo is included.

## Behavior

Three station flags are saved to localStorage if available; clear and form reset remove bookmarks. The control participates in native form serialization, reset and disabled state. Keyboard controls use native inputs/buttons; motion respects reduced-motion preference. All data is manual/local, not live weather.
