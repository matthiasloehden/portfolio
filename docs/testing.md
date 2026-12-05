# Testing

Run `yarn check` for TypeScript, Oxc lint and format checks, and Vitest. Run `yarn generate` for static generation. Browser tests use `yarn test:e2e`.

## Type coverage

`yarn type-check` prepares Nuxt declarations, checks the generated application project, then checks `tsconfig.tooling.json`. Nuxt includes application code, Vue templates, i18n and Nuxt configuration with strict checking. The tooling project adds unit tests, E2E tests, scripts, Vitest configuration and Playwright configuration. Root compiler options do not propagate through project references.

## Test boundaries

Vitest checks domain rules and renderer support code without a GPU. Playwright checks hydration, navigation, settings, motion and accessibility in desktop and mobile Chromium. SwiftShader provides software WebGL in CI. Browser emulation does not prove performance on a physical mobile GPU.

Most browser tests seed low rendering quality to limit unrelated rendering load. Historical migration fixtures must remain pinned to their historical formats. Dedicated default-preference tests must opt out of seeding before navigation.

Lighthouse is a manual workflow. It is not a deployment gate. Automated accessibility checks complement keyboard and screen-reader review; they do not prove complete accessibility.

## Physical mobile procedure

Use a fresh browser profile. Check first paint and hydration, all pages, locale changes and settings persistence. Change scenes repeatedly and check crossfades. Scroll for several minutes in each scene. Compare particle taps with native scrolling and cancellation. Check pause/resume, orientation changes, manual quality presets and automatic quality. Confirm inactive scenes retain their canvas without continuous simulation. Measure frame intervals and GPU cost on the device before making performance claims.
