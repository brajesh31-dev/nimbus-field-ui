# Report Checklist

Track four required report completion states from validated fields.

## Use

Import `@brajesh31-dev/nimbus-report-checklist` from the GitHub Packages registry after release, then use `<nimbus-report-checklist name="report-checklist"></nimbus-report-checklist>`. Standalone HTML demo is included.

## Behavior

Valid station code, date and temperature enable review. Any edit revokes the reviewed checkbox and recalculates progress. The control participates in native form serialization, reset and disabled state. Keyboard controls use native inputs/buttons; motion respects reduced-motion preference. All data is manual/local, not live weather.
