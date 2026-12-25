# Installation and integration

Nimbus Field UI offers 90 independent browser custom elements and one umbrella package. Each includes standalone HTML, JavaScript, CSS, and its own original WebP assets. No runtime framework or third-party CDN is required.

## GitHub Packages

The release workflow publishes scoped packages to **GitHub Packages**, not npmjs.com. Configure the scope once in your project's `.npmrc`:

```ini
@brajesh31-dev:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=${NODE_AUTH_TOKEN}
```

Set `NODE_AUTH_TOKEN` in your environment to a credential authorized to read the packages. Never commit the token itself. Commands below require the corresponding version to have been published; check the [release](https://github.com/brajesh31-dev/nimbus-field-ui/releases) first.

Install all controls:

```sh
npm install @brajesh31-dev/nimbus-field-ui
```

Or one control:

```sh
npm install @brajesh31-dev/nimbus-wind-vane
```

```js
import '@brajesh31-dev/nimbus-wind-vane';
// alternatively:
import '@brajesh31-dev/nimbus-field-ui/wind-vane';
```

```html
<form id="observations">
  <nimbus-wind-vane name="bearing"></nimbus-wind-vane>
  <button type="reset">Reset</button>
</form>
```

Use standard form serialization, or read the component's documented `value` property. Native form reset and disabled state are supported; the local image attachment exports metadata only.

## Release archives without registry credentials

Download the appropriate `.tgz` and `SHA256SUMS` from the release. Verify the downloaded archive using the matching checksum, then:

```sh
npm install ./brajesh31-dev-nimbus-wind-vane-0.1.0.tgz
npm install ./brajesh31-dev-nimbus-field-ui-0.1.0.tgz
```

The release workflow validates checksums, package manifests, offline installations, and source/art byte equality.

## Individual install commands

| Component | Command | Browser demo |
|---|---|---|
| Wind Vane | `npm install @brajesh31-dev/nimbus-wind-vane` | [Open](https://brajesh31-dev.github.io/nimbus-field-ui/wind-vane/) |
| Temperature Threshold | `npm install @brajesh31-dev/nimbus-temperature-threshold` | [Open](https://brajesh31-dev.github.io/nimbus-field-ui/temperature-threshold/) |
| Rain Gauge | `npm install @brajesh31-dev/nimbus-rain-gauge` | [Open](https://brajesh31-dev.github.io/nimbus-field-ui/rain-gauge/) |
| Pressure Calibration | `npm install @brajesh31-dev/nimbus-pressure-calibration` | [Open](https://brajesh31-dev.github.io/nimbus-field-ui/pressure-calibration/) |
| Cloud Cover Grid | `npm install @brajesh31-dev/nimbus-cloud-cover-grid` | [Open](https://brajesh31-dev.github.io/nimbus-field-ui/cloud-cover-grid/) |
| Dew Observation | `npm install @brajesh31-dev/nimbus-dew-observation` | [Open](https://brajesh31-dev.github.io/nimbus-field-ui/dew-observation/) |
| Snow Depth | `npm install @brajesh31-dev/nimbus-snow-depth` | [Open](https://brajesh31-dev.github.io/nimbus-field-ui/snow-depth/) |
| Visibility Scope | `npm install @brajesh31-dev/nimbus-visibility-scope` | [Open](https://brajesh31-dev.github.io/nimbus-field-ui/visibility-scope/) |
| Cup Anemometer | `npm install @brajesh31-dev/nimbus-cup-anemometer` | [Open](https://brajesh31-dev.github.io/nimbus-field-ui/cup-anemometer/) |
| Gust Recorder | `npm install @brajesh31-dev/nimbus-gust-recorder` | [Open](https://brajesh31-dev.github.io/nimbus-field-ui/gust-recorder/) |
| Humidity Dial | `npm install @brajesh31-dev/nimbus-humidity-dial` | [Open](https://brajesh31-dev.github.io/nimbus-field-ui/humidity-dial/) |
| Wind Rose Tally | `npm install @brajesh31-dev/nimbus-wind-rose-tally` | [Open](https://brajesh31-dev.github.io/nimbus-field-ui/wind-rose-tally/) |
| Frost Tile | `npm install @brajesh31-dev/nimbus-frost-tile` | [Open](https://brajesh31-dev.github.io/nimbus-field-ui/frost-tile/) |
| Ground Temperature Profile | `npm install @brajesh31-dev/nimbus-ground-temperature-profile` | [Open](https://brajesh31-dev.github.io/nimbus-field-ui/ground-temperature-profile/) |
| Thermal Unit Converter | `npm install @brajesh31-dev/nimbus-thermal-unit-converter` | [Open](https://brajesh31-dev.github.io/nimbus-field-ui/thermal-unit-converter/) |
| Pressure Unit Converter | `npm install @brajesh31-dev/nimbus-pressure-unit-converter` | [Open](https://brajesh31-dev.github.io/nimbus-field-ui/pressure-unit-converter/) |
| Rain Rate Calculator | `npm install @brajesh31-dev/nimbus-rain-rate-calculator` | [Open](https://brajesh31-dev.github.io/nimbus-field-ui/rain-rate-calculator/) |
| Snow Water Ratio | `npm install @brajesh31-dev/nimbus-snow-water-ratio` | [Open](https://brajesh31-dev.github.io/nimbus-field-ui/snow-water-ratio/) |
| Sky Aperture | `npm install @brajesh31-dev/nimbus-sky-aperture` | [Open](https://brajesh31-dev.github.io/nimbus-field-ui/sky-aperture/) |
| Light Intensity Meter | `npm install @brajesh31-dev/nimbus-light-intensity-meter` | [Open](https://brajesh31-dev.github.io/nimbus-field-ui/light-intensity-meter/) |
| Shadow Azimuth | `npm install @brajesh31-dev/nimbus-shadow-azimuth` | [Open](https://brajesh31-dev.github.io/nimbus-field-ui/shadow-azimuth/) |
| Sun Position Note | `npm install @brajesh31-dev/nimbus-sun-position-note` | [Open](https://brajesh31-dev.github.io/nimbus-field-ui/sun-position-note/) |
| Horizon Survey | `npm install @brajesh31-dev/nimbus-horizon-survey` | [Open](https://brajesh31-dev.github.io/nimbus-field-ui/horizon-survey/) |
| Lens Filter Comparison | `npm install @brajesh31-dev/nimbus-lens-filter-comparison` | [Open](https://brajesh31-dev.github.io/nimbus-field-ui/lens-filter-comparison/) |
| Cloud Form Picker | `npm install @brajesh31-dev/nimbus-cloud-form-picker` | [Open](https://brajesh31-dev.github.io/nimbus-field-ui/cloud-form-picker/) |
| Cloud Layer Arrangement | `npm install @brajesh31-dev/nimbus-cloud-layer-arrangement` | [Open](https://brajesh31-dev.github.io/nimbus-field-ui/cloud-layer-arrangement/) |
| Fog Observation Map | `npm install @brajesh31-dev/nimbus-fog-observation-map` | [Open](https://brajesh31-dev.github.io/nimbus-field-ui/fog-observation-map/) |
| Twilight Observation | `npm install @brajesh31-dev/nimbus-twilight-observation` | [Open](https://brajesh31-dev.github.io/nimbus-field-ui/twilight-observation/) |
| Star Visibility Count | `npm install @brajesh31-dev/nimbus-star-visibility-count` | [Open](https://brajesh31-dev.github.io/nimbus-field-ui/star-visibility-count/) |
| Sky Photo Comparison | `npm install @brajesh31-dev/nimbus-sky-photo-comparison` | [Open](https://brajesh31-dev.github.io/nimbus-field-ui/sky-photo-comparison/) |
| Sampling Timer | `npm install @brajesh31-dev/nimbus-sampling-timer` | [Open](https://brajesh31-dev.github.io/nimbus-field-ui/sampling-timer/) |
| Observation Interval | `npm install @brajesh31-dev/nimbus-observation-interval` | [Open](https://brajesh31-dev.github.io/nimbus-field-ui/observation-interval/) |
| Sample Count Stepper | `npm install @brajesh31-dev/nimbus-sample-count-stepper` | [Open](https://brajesh31-dev.github.io/nimbus-field-ui/sample-count-stepper/) |
| Sampling Sequence | `npm install @brajesh31-dev/nimbus-sampling-sequence` | [Open](https://brajesh31-dev.github.io/nimbus-field-ui/sampling-sequence/) |
| Instrument Readiness | `npm install @brajesh31-dev/nimbus-instrument-readiness` | [Open](https://brajesh31-dev.github.io/nimbus-field-ui/instrument-readiness/) |
| Sample Label | `npm install @brajesh31-dev/nimbus-sample-label` | [Open](https://brajesh31-dev.github.io/nimbus-field-ui/sample-label/) |
| Sample Depth Range | `npm install @brajesh31-dev/nimbus-sample-depth-range` | [Open](https://brajesh31-dev.github.io/nimbus-field-ui/sample-depth-range/) |
| Measurement Replicate Grid | `npm install @brajesh31-dev/nimbus-measurement-replicate-grid` | [Open](https://brajesh31-dev.github.io/nimbus-field-ui/measurement-replicate-grid/) |
| Measurement Median | `npm install @brajesh31-dev/nimbus-measurement-median` | [Open](https://brajesh31-dev.github.io/nimbus-field-ui/measurement-median/) |
| Measurement Spread | `npm install @brajesh31-dev/nimbus-measurement-spread` | [Open](https://brajesh31-dev.github.io/nimbus-field-ui/measurement-spread/) |
| Outlier Review | `npm install @brajesh31-dev/nimbus-outlier-review` | [Open](https://brajesh31-dev.github.io/nimbus-field-ui/outlier-review/) |
| Sensor Offset | `npm install @brajesh31-dev/nimbus-sensor-offset` | [Open](https://brajesh31-dev.github.io/nimbus-field-ui/sensor-offset/) |
| Sensor Precision | `npm install @brajesh31-dev/nimbus-sensor-precision` | [Open](https://brajesh31-dev.github.io/nimbus-field-ui/sensor-precision/) |
| Field Unit Selector | `npm install @brajesh31-dev/nimbus-field-unit-selector` | [Open](https://brajesh31-dev.github.io/nimbus-field-ui/field-unit-selector/) |
| Measurement Uncertainty | `npm install @brajesh31-dev/nimbus-measurement-uncertainty` | [Open](https://brajesh31-dev.github.io/nimbus-field-ui/measurement-uncertainty/) |
| Station Marker | `npm install @brajesh31-dev/nimbus-station-marker` | [Open](https://brajesh31-dev.github.io/nimbus-field-ui/station-marker/) |
| Station Code | `npm install @brajesh31-dev/nimbus-station-code` | [Open](https://brajesh31-dev.github.io/nimbus-field-ui/station-code/) |
| Elevation Profile | `npm install @brajesh31-dev/nimbus-elevation-profile` | [Open](https://brajesh31-dev.github.io/nimbus-field-ui/elevation-profile/) |
| Terrain Aspect | `npm install @brajesh31-dev/nimbus-terrain-aspect` | [Open](https://brajesh31-dev.github.io/nimbus-field-ui/terrain-aspect/) |
| Site Slope | `npm install @brajesh31-dev/nimbus-site-slope` | [Open](https://brajesh31-dev.github.io/nimbus-field-ui/site-slope/) |
| Coordinate Entry | `npm install @brajesh31-dev/nimbus-coordinate-entry` | [Open](https://brajesh31-dev.github.io/nimbus-field-ui/coordinate-entry/) |
| Location Label | `npm install @brajesh31-dev/nimbus-location-label` | [Open](https://brajesh31-dev.github.io/nimbus-field-ui/location-label/) |
| Shelter Orientation | `npm install @brajesh31-dev/nimbus-shelter-orientation` | [Open](https://brajesh31-dev.github.io/nimbus-field-ui/shelter-orientation/) |
| Equipment Slot Tray | `npm install @brajesh31-dev/nimbus-equipment-slot-tray` | [Open](https://brajesh31-dev.github.io/nimbus-field-ui/equipment-slot-tray/) |
| Instrument Mount | `npm install @brajesh31-dev/nimbus-instrument-mount` | [Open](https://brajesh31-dev.github.io/nimbus-field-ui/instrument-mount/) |
| Station Battery Log | `npm install @brajesh31-dev/nimbus-station-battery-log` | [Open](https://brajesh31-dev.github.io/nimbus-field-ui/station-battery-log/) |
| Calibration Date | `npm install @brajesh31-dev/nimbus-calibration-date` | [Open](https://brajesh31-dev.github.io/nimbus-field-ui/calibration-date/) |
| Equipment Checklist | `npm install @brajesh31-dev/nimbus-equipment-checklist` | [Open](https://brajesh31-dev.github.io/nimbus-field-ui/equipment-checklist/) |
| Inspection Sequence | `npm install @brajesh31-dev/nimbus-inspection-sequence` | [Open](https://brajesh31-dev.github.io/nimbus-field-ui/inspection-sequence/) |
| Field Pack Capacity | `npm install @brajesh31-dev/nimbus-field-pack-capacity` | [Open](https://brajesh31-dev.github.io/nimbus-field-ui/field-pack-capacity/) |
| Daily Observation Calendar | `npm install @brajesh31-dev/nimbus-daily-observation-calendar` | [Open](https://brajesh31-dev.github.io/nimbus-field-ui/daily-observation-calendar/) |
| Observation Timestamp | `npm install @brajesh31-dev/nimbus-observation-timestamp` | [Open](https://brajesh31-dev.github.io/nimbus-field-ui/observation-timestamp/) |
| Observation Note | `npm install @brajesh31-dev/nimbus-observation-note` | [Open](https://brajesh31-dev.github.io/nimbus-field-ui/observation-note/) |
| Observation Tags | `npm install @brajesh31-dev/nimbus-observation-tags` | [Open](https://brajesh31-dev.github.io/nimbus-field-ui/observation-tags/) |
| Weather Diary Filter | `npm install @brajesh31-dev/nimbus-weather-diary-filter` | [Open](https://brajesh31-dev.github.io/nimbus-field-ui/weather-diary-filter/) |
| Reading Timeline | `npm install @brajesh31-dev/nimbus-reading-timeline` | [Open](https://brajesh31-dev.github.io/nimbus-field-ui/reading-timeline/) |
| Reading Compare | `npm install @brajesh31-dev/nimbus-reading-compare` | [Open](https://brajesh31-dev.github.io/nimbus-field-ui/reading-compare/) |
| Series Highlight | `npm install @brajesh31-dev/nimbus-series-highlight` | [Open](https://brajesh31-dev.github.io/nimbus-field-ui/series-highlight/) |
| Local Chart Range | `npm install @brajesh31-dev/nimbus-local-chart-range` | [Open](https://brajesh31-dev.github.io/nimbus-field-ui/local-chart-range/) |
| Observation Sorting | `npm install @brajesh31-dev/nimbus-observation-sorting` | [Open](https://brajesh31-dev.github.io/nimbus-field-ui/observation-sorting/) |
| Missing Sample Marker | `npm install @brajesh31-dev/nimbus-missing-sample-marker` | [Open](https://brajesh31-dev.github.io/nimbus-field-ui/missing-sample-marker/) |
| Observation Approval | `npm install @brajesh31-dev/nimbus-observation-approval` | [Open](https://brajesh31-dev.github.io/nimbus-field-ui/observation-approval/) |
| Observation Correction | `npm install @brajesh31-dev/nimbus-observation-correction` | [Open](https://brajesh31-dev.github.io/nimbus-field-ui/observation-correction/) |
| Station Bookmark | `npm install @brajesh31-dev/nimbus-station-bookmark` | [Open](https://brajesh31-dev.github.io/nimbus-field-ui/station-bookmark/) |
| Observation Archive | `npm install @brajesh31-dev/nimbus-observation-archive` | [Open](https://brajesh31-dev.github.io/nimbus-field-ui/observation-archive/) |
| Field Navigation | `npm install @brajesh31-dev/nimbus-field-navigation` | [Open](https://brajesh31-dev.github.io/nimbus-field-ui/field-navigation/) |
| Instrument Search | `npm install @brajesh31-dev/nimbus-instrument-search` | [Open](https://brajesh31-dev.github.io/nimbus-field-ui/instrument-search/) |
| Collection Tabs | `npm install @brajesh31-dev/nimbus-collection-tabs` | [Open](https://brajesh31-dev.github.io/nimbus-field-ui/collection-tabs/) |
| Local Preferences | `npm install @brajesh31-dev/nimbus-local-preferences` | [Open](https://brajesh31-dev.github.io/nimbus-field-ui/local-preferences/) |
| Observation Import | `npm install @brajesh31-dev/nimbus-observation-import` | [Open](https://brajesh31-dev.github.io/nimbus-field-ui/observation-import/) |
| Observation Export | `npm install @brajesh31-dev/nimbus-observation-export` | [Open](https://brajesh31-dev.github.io/nimbus-field-ui/observation-export/) |
| Report Field Selector | `npm install @brajesh31-dev/nimbus-report-field-selector` | [Open](https://brajesh31-dev.github.io/nimbus-field-ui/report-field-selector/) |
| Chart Label Editor | `npm install @brajesh31-dev/nimbus-chart-label-editor` | [Open](https://brajesh31-dev.github.io/nimbus-field-ui/chart-label-editor/) |
| Local Image Attachment | `npm install @brajesh31-dev/nimbus-local-image-attachment` | [Open](https://brajesh31-dev.github.io/nimbus-field-ui/local-image-attachment/) |
| Sample Print Preview | `npm install @brajesh31-dev/nimbus-sample-print-preview` | [Open](https://brajesh31-dev.github.io/nimbus-field-ui/sample-print-preview/) |
| Station Summary | `npm install @brajesh31-dev/nimbus-station-summary` | [Open](https://brajesh31-dev.github.io/nimbus-field-ui/station-summary/) |
| Shift Handover | `npm install @brajesh31-dev/nimbus-shift-handover` | [Open](https://brajesh31-dev.github.io/nimbus-field-ui/shift-handover/) |
| Field Report Builder | `npm install @brajesh31-dev/nimbus-field-report-builder` | [Open](https://brajesh31-dev.github.io/nimbus-field-ui/field-report-builder/) |
| Report Checklist | `npm install @brajesh31-dev/nimbus-report-checklist` | [Open](https://brajesh31-dev.github.io/nimbus-field-ui/report-checklist/) |
| Final Observation Board | `npm install @brajesh31-dev/nimbus-final-observation-board` | [Open](https://brajesh31-dev.github.io/nimbus-field-ui/final-observation-board/) |


## Local development

```sh
npm install
npm run check
npx playwright install --with-deps --only-shell chromium
npm test
npm run pack:release -- ./dist
```

All source controls are framework-free; serve the checkout through a local HTTP server so ES modules resolve normally. The gallery and standalone pages use local asset URLs relative to each module.

