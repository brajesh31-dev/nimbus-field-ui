# Local Preferences

Store local preferred units and this control’s motion preference.

## Use

Import `@brajesh31-dev/nimbus-local-preferences` from the GitHub Packages registry after release, then use `<nimbus-local-preferences name="local-preferences"></nimbus-local-preferences>`. Standalone HTML demo is included.

## Behavior

Unit metadata and quiet motion are independent and persist locally when storage is available; reset restores metric and standard motion. The control participates in native form serialization, reset and disabled state. Keyboard controls use native inputs/buttons; motion respects reduced-motion preference. All data is manual/local, not live weather.
