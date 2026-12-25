# Reading Compare

Compare two recorded readings and reverse the signed difference.

## Use

Import `@brajesh31-dev/nimbus-reading-compare` from the GitHub Packages registry after release, then use `<nimbus-reading-compare name="reading-compare"></nimbus-reading-compare>`. Standalone HTML demo is included.

## Behavior

The two selectors are independent; delta is always second minus first; swap negates the difference. The control participates in native form serialization, reset and disabled state. Keyboard controls use native inputs/buttons; motion respects reduced-motion preference. All data is manual/local, not live weather.
