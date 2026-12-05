# Testing

Run `yarn check` for TypeScript, Oxc lint and format checks, and Vitest. Run `yarn generate` for static generation. Browser tests use `yarn test:e2e`.

## Type coverage

`yarn type-check` prepares Nuxt declarations, checks the generated application project, then checks `tsconfig.tooling.json`. Nuxt includes application code, Vue templates, i18n and Nuxt configuration with strict checking. The tooling project adds unit tests, E2E tests, scripts, Vitest configuration and Playwright configuration. Root compiler options do not propagate through project references.

## Test boundaries

Vitest checks domain rules and renderer support code without a GPU. Playwright checks hydration, navigation, settings, motion and accessibility in desktop and mobile Chromium. SwiftShader provides software WebGL in CI. Browser emulation does not prove performance on a physical mobile GPU.

Most browser tests seed low rendering quality to limit unrelated rendering load. Historical migration fixtures must remain pinned to their historical formats. Dedicated default-preference tests must opt out of seeding before navigation.

On WSL, an unreachable X11 display can prevent headless Chromium from creating a WebGL2 context even with SwiftShader enabled. If browser diagnostics include `xcb_connect() failed`, unset `DISPLAY` for the headless test command, for example `env -u DISPLAY yarn test:e2e`. Keep it available for headed tests.

Lighthouse is a manual workflow. It is not a deployment gate. Automated accessibility checks complement keyboard and screen-reader review; they do not prove complete accessibility.

## Physical mobile procedure

Use a fresh browser profile. Check first paint and hydration, all pages, locale changes and settings persistence. Change scenes repeatedly and check crossfades. Scroll for several minutes in each scene. Compare particle taps with native scrolling and cancellation. Let tap and scroll impulses decay, then verify idle ring recovery over several minutes. Check pause/resume, orientation changes, manual quality presets and automatic quality. Confirm inactive scenes retain their canvas without continuous simulation. Measure frame intervals, GPU cost and particle quantization on the device before making performance claims.

For bundle-size investigations, separate first-load requests from idle prewarming and scene changes. Record transferred and decoded bytes for each phase before changing chunk boundaries. A large lazy Three.js chunk alone does not establish a first-paint bottleneck.

## Generated deployment artifact

For the GitHub Pages base path, generate and test the same files:

```sh
NUXT_APP_BASE_URL=/portfolio/ yarn generate
NUXT_APP_BASE_URL=/portfolio/ yarn test:e2e:static
```

Static mode starts the local artifact server. It serves directory indexes and assets under the configured prefix and returns 404 for missing pages; it has no SPA fallback. Test navigation and URL assertions use `appPath` so a leading slash cannot discard that prefix. `yarn test:e2e` retains development-server mode.

CI generates once, runs Chromium against that output, then uploads it for deployment. Deployment requires `main` and successful static/browser jobs. The manual Lighthouse job uses the same server and configured prefix. Manual auto-fix stages tracked changes only, checks them before committing, and explicitly dispatches CI because GITHUB_TOKEN pushes do not emit push workflows.

Registry tests enumerate scenes, control keys, primitive types, runtime bounds, presets and theme tokens. Initial CSS palette tests allow byte-alpha quantization without changing color values. Localization tests cover stable content contracts. `yarn check:docs` checks local Markdown links and concrete source-file references without fetching external URLs; it is part of `yarn check` and CI.
