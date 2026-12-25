<div align="center">

# Nimbus Field UI

**Between sky and stone.**

Tactile, original alpine field instruments for the web.

[![Component checks](https://github.com/brajesh31-dev/nimbus-field-ui/actions/workflows/ci.yml/badge.svg)](https://github.com/brajesh31-dev/nimbus-field-ui/actions/workflows/ci.yml)
[![GitHub Pages](https://github.com/brajesh31-dev/nimbus-field-ui/actions/workflows/pages.yml/badge.svg)](https://github.com/brajesh31-dev/nimbus-field-ui/actions/workflows/pages.yml)
[MIT License](LICENSE)

[Live interactive gallery](https://brajesh31-dev.github.io/nimbus-field-ui/) · [Component catalog](docs/CATALOG.md) · [Roadmap](docs/ROADMAP.md)

</div>

![Original illustrated alpine weather station on a snow-covered summit](gallery-art/station.webp)

## Contents

- [What is Nimbus Field?](#what-is-nimbus-field)
- [Project status](#project-status)
- [Component architecture](#component-architecture)
- [Using the controls](#using-the-controls)
- [Native forms and interactions](#native-forms-and-interactions)
- [Testing and release](#testing-and-release)
- [Documentation](#documentation)
- [License and asset provenance](#license-and-asset-provenance)

## What is Nimbus Field?

An original web component kit that draws from physical weather observation tools: brushed metal dials, enamel instrument panels, real image layers, calibrated rain gauges, optical comparison scopes and field notebooks. It is designed for applications that need meaningful local data entry and inspection interactions, not static illustrations.

Each component is an independent custom element with dedicated WebP assets, JavaScript, CSS, HTML preview and package manifest. Keyboard and pointer controls edit the same canonical state. Decorative image layers do not substitute for accessible inputs.

**Nimbus Field does not provide live forecasts, emergency warnings, avalanche assessments, or equipment certification.** All data is entered locally or supplied by the host application. Demonstration calculations are simple local arithmetic.

## Project status

The source includes **90 distinct components** (270 original component WebP layers, plus the gallery illustration). The [catalog](docs/CATALOG.md) describes the exact source inventory; the [live gallery](https://brajesh31-dev.github.io/nimbus-field-ui/) shows what has deployed. GitHub Actions browser testing and package validation are required before final release.

| Family | Examples |
|---|---|
| Weather instruments | Wind Vane, Humidity Dial, Rain Gauge |
| Sky and optics | Cloud Cover Grid, Sky Aperture, Lens Filter Comparison |
| Sampling | Sampling Timer, Observation Interval, Sampling Sequence |
| Field recording | Sample Label and further observation controls in the roadmap |

## Component architecture

```mermaid
flowchart LR
  A[Native keyboard or pointer input] --> B[Validated local state]
  B --> C[Accessible output and labels]
  B --> D[Original image layers and reversible motion]
  B --> E[Native form value]
  E --> F[Host application]
```

The repository uses browser-native ES modules and form-associated custom elements. No runtime framework or remote API is necessary.

## Using the controls

Open the gallery, search or filter a category, interact directly, and use the standalone instrument link for an isolated preview.

Clone or download the repository and import a module from the desired component folder:

```html
<script type="module" src="./wind-vane/wind-vane.js"></script>
<form>
  <nimbus-wind-vane name="wind"></nimbus-wind-vane>
  <button type="reset">Reset</button>
</form>
```

For local verification:

```sh
npm install --ignore-scripts
npm run check
npx playwright install --with-deps --only-shell chromium
npm test
```

A complete final release will provide a short install name per component and one umbrella archive. GitHub Packages registry names are defined in package manifests; public npmjs publication is not represented here.

## Native forms and interactions

- The value property reads the canonical state; setting it validates values and reapplies visual state.
- Custom elements serialize through native FormData.
- Form reset restores the documented initial values.
- Native range, number, button and checkbox controls provide keyboard equivalents.
- Reduced-motion preferences suppress decorative transitions and animation.

Refer to each component's README for its documented initial state and exact use.

## Testing and release

CI runs syntax/static WebP checks, Chromium browser verification at desktop and mobile sizes with normal and reduced motion, and package dry runs. Local offline package verification checks exported JavaScript, CSS, standalone HTML and artwork match source byte for byte.

GitHub Pages deploys via GitHub Actions. Final releases will include per-component archives, an umbrella archive and SHA256 sums, and GitHub Packages versions after verification.

## Documentation

| Document | Purpose |
|---|---|
| [Catalog](docs/CATALOG.md) | Component inventory and interaction |
| [Roadmap](docs/ROADMAP.md) | Planned distinct components |
| [Architecture](docs/ARCHITECTURE.md) | State and code organization |
| [Choreography](docs/CHOREOGRAPHY.md) | Illustrated mechanisms, reversal and timing |
| [Accessibility](docs/ACCESSIBILITY.md) | Native inputs and reduced motion |
| [Installation](docs/INSTALL.md) | All 90 install commands and umbrella installation |
| [Release verification](docs/RELEASE.md) | Browser, archive, registry and deployment gates |
| [LLM guide](llms.txt) | Concise component and integration context |
| [Contributing](CONTRIBUTING.md) | Development contributions |
| [Security](SECURITY.md) | Security reporting |

## License and asset provenance

Original code is distributed under the [MIT license](LICENSE). Original illustrated instrument assets are integrated into this kit as WebP files; details are in [NOTICE.md](NOTICE.md). No third-party music or external forecast feed is included.

**Brajesh Kumar** · [brajesh31-dev](https://github.com/brajesh31-dev)
