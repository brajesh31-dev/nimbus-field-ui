# Local Image Attachment

Preview a validated local image file without uploading it.

## Use

Import `@brajesh31-dev/nimbus-local-image-attachment` from the GitHub Packages registry after release, then use `<nimbus-local-image-attachment name="local-image-attachment"></nimbus-local-image-attachment>`. Standalone HTML demo is included.

## Behavior

JPEG, PNG, WebP up to five MiB, decoded dimensions bounded; previous attachment stays if new file fails. Blob URL released on replacement/removal. The control participates in native form serialization, reset and disabled state. Keyboard controls use native inputs/buttons; motion respects reduced-motion preference. All data is manual/local, not live weather.
