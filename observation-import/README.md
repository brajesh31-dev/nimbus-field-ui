# Observation Import

Validate actual local CSV files and apply only a complete valid preview.

## Use

Import `@brajesh31-dev/nimbus-observation-import` from the GitHub Packages registry after release, then use `<nimbus-observation-import name="observation-import"></nimbus-observation-import>`. Standalone HTML demo is included.

## Behavior

Local CSV supports quotes, CRLF and BOM; strict exact headers, unique IDs, validated temperatures; max 200 rows and 1 MiB. Invalid imports do not replace applied data. The control participates in native form serialization, reset and disabled state. Keyboard controls use native inputs/buttons; motion respects reduced-motion preference. All data is manual/local, not live weather.
