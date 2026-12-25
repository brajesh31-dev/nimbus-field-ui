# Equipment Slot Tray

Move equipment into free slots, preserving the inventory.

## Use

Import `@brajesh31-dev/nimbus-equipment-slot-tray` from the GitHub Packages registry after release, then use `<nimbus-equipment-slot-tray name="equipment-slot-tray"></nimbus-equipment-slot-tray>`. Standalone HTML demo is included.

## Behavior

Two tools occupy three slots. Moving a tool changes only its position; occupied slots cannot be overwritten. Undo restores the prior allocation. The control participates in native form serialization, reset and disabled state. Keyboard controls use native inputs/buttons; motion respects reduced-motion preference. All data is manual/local, not live weather.
