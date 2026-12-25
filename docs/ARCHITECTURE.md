# Instrument architecture

## Component model

Nimbus is a collection of browser-native, form-associated custom elements. Each folder contains a dedicated ES module, shadow-scoped component CSS, standalone HTML and demo styles, three original WebP layers, its own package manifest, README, license and provenance note. The gallery imports the same modules, not a screenshot or a separate approximation.

```mermaid
flowchart LR
    User[Keyboard / pointer / native input] --> Validate[Validate or constrain]
    Validate --> State[Canonical component state]
    State --> Output[Accessible value and status]
    State --> Art[Local artwork layer choreography]
    State --> Form[ElementInternals form value]
    State --> Event[Composed change event]
    Form --> Host[Host application's form]
    Event --> Host
```

## Separation of concerns

- Canonical values are separate from display rounding, draft and reviewed snapshots, sort/filter projections, and decorative art.
- Native controls supply keyboard interaction. Pointer-enabled instruments have an equivalent native input.
- Independent modules use relative asset paths through import.meta.url, so the same package works in a bundled or native module application.
- CSS transitions update visual mechanisms from actual values. Reduced-motion preferences suppress nonessential animation.
- Form reset restores documented initial values and disabled state prevents edits. Local preference/bookmark controls persist only when storage is available.
- Local image attachment uses object URLs, decoded dimensions and size/type validation. CSV import validates all rows before applying; exports use exact Blob contents and remain local.

## Deployment and package layout

```text
component-name/
  component-name.js
  component-name.css
  index.html
  demo.css
  art/*.webp
  README.md
  LICENSE
  NOTICE.md
  package.json
index.html
gallery.js
gallery.css
gallery-art/
docs/
tests/
scripts/
.github/workflows/
```

Pages uses GitHub Actions to assemble source and assets; no backend is required. Individual packages are published with dedicated scoped names, while the umbrella exports each component subpath. All observed measurements are entered data or local demo values, not forecasts.
