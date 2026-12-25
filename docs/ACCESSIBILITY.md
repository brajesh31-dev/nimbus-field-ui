# Accessibility

## Interaction semantics

- Native sliders, checkboxes, radio groups, number inputs, selects, date inputs, buttons and anchor links provide keyboard and assistive-technology access.
- Every control has a visible label or accessible name. Numeric range controls expose contextual output, and sample status uses appropriate live regions.
- Pointer interaction has native keyboard alternatives; reorder operations include earlier/later buttons in addition to drag behavior.
- Collection tabs expose tab roles, selected state, controlled panels, roving tab index and Arrow/Home/End handling.
- Real navigation links preserve browser fragment history; the mobile menu closes after selection and Escape.
- Inputs and buttons provide focus outlines. Decorative artwork does not replace or conceal the corresponding native control.
- Form-associated elements serialize documented state and respect disabled/reset behavior.
- Motion respects prefers-reduced-motion, with optional local preference metadata. Status updates remain understandable without animation.

## Verification

The browser suite exercises 930, 390 and 320 pixel viewport widths in standard and reduced-motion modes. It checks gallery discovery/filtering, specific component state transitions, standalone form serialization/reset and image load completeness. Manual hosted checks complement CI.

Automated testing is not a substitute for independent assistive-technology and device testing. Report accessibility regressions through the issue template, including browser, platform, interaction, and expected behavior.
