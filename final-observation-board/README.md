# Final Observation Board

Validate four readings and export an exact reviewed JSON snapshot.

## Use

Import `@brajesh31-dev/nimbus-final-observation-board` from the GitHub Packages registry after release, then use `<nimbus-final-observation-board name="final-observation-board"></nimbus-final-observation-board>`. Standalone HTML demo is included.

## Behavior

Temperature, pressure, humidity and wind have explicit bounds. Review locks an exact snapshot; edit clears it and export downloads it locally. The control participates in native form serialization, reset and disabled state. Keyboard controls use native inputs/buttons; motion respects reduced-motion preference. All data is manual/local, not live weather.
