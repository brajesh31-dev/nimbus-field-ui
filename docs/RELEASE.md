# Release verification

## Gates

1. All 90 named components appear in the manifest, catalog, gallery, and standalone routes.
2. Static source validation, CSV parser and serialization assertions, and every image header check pass.
3. Chromium browser suite runs at 930, 390 and 320 pixels under standard and reduced motion, exercising the gallery, component interactions and every standalone form.
4. The 90 individual archives and umbrella archive install offline, with source code and artwork matched byte-for-byte.
5. npm audit for the development dependency graph reports no vulnerabilities before release.
6. GitHub Pages deploys through Actions. Confirm the actual hosted gallery and browser interactions after deployment.
7. Release archives are immutable: 91 .tgz assets plus SHA256SUMS. The registry workflow verifies SHA-512 integrity of all 91 versions.

A successful build is not a published release. Check the GitHub Actions run, actual release assets, and registry verification step before reporting completion. Failed releases are diagnosed without overwriting an existing tag or changing published bytes. No npmjs publishing is included.
