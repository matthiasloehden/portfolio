# Architecture

Nuxt generates static localized pages for GitHub Pages. Vue owns UI state and browser integration. Framework-neutral modules own validation, migration and renderer support rules.

```mermaid
flowchart TD
  Pages[Pages and layouts] --> Components[Feature and shared components]
  Components --> Composables[Application composables]
  Composables --> Registry[Background settings registry]
  Registry --> Domain[Domain rules and validation]
  Composables --> Domain
  Domain --> Definitions[Immutable theme definitions]
  Composables --> Utilities[Browser utilities]
  Composables --> Content[Typed locale content]
  Components --> Renderers[Scene renderers]
```

| Layer | Responsibility |
| --- | --- |
| `app/pages`, `app/layouts` | Routes, metadata and shared application shell |
| `app/components` | Feature UI and browser integration; shared UI when reuse warrants it |
| `app/composables` | Nuxt application state and derived UI values |
| `app/config` | Routes, locales, theme definitions and scene settings registries |
| `app/domain` | Framework-neutral validation, settings precedence and migration |
| `app/data/content` | Typed locale bundles with stable IDs and route targets |
| `app/types` | Cross-feature contracts |
| `app/utils` | Focused utilities and browser boundaries |

## State and browser ownership

Preferences, active route and random-session values use Nuxt `useState`. They belong to the current app, including during server rendering. The first-paint theme script supplies a random value that hydration reuses.

Display-preference browser runtimes are keyed by Nuxt app in a WeakMap. Each owns its storage adapter, coalesced writer, media query and listeners. Server rendering does not construct those handles. Initialization is idempotent. Cleanup flushes pending writes and removes the exact registered callbacks, even when requested by a different composable caller. Language detection also retains its registered cleanup by app. The default layout owns initialization and disposal; HMR releases existing listeners.

The storage adapter contains browser failures. Domain modules decode untrusted values. Settings definitions distinguish recommended ranges, experimental inputs, preset inheritance and final runtime bounds. See [themes.md](themes.md) and [backgrounds.md](backgrounds.md).

## Content and rendering

Locale bundles load on demand and remain cached for reuse. English is the structural reference. UI messages and portfolio content are separate. See [translations.md](translations.md).

Scene controllers own input, scheduling and environment listeners. Renderers own Canvas2D or Three.js resources. Particle simulation owns compute state. Initialized scenes remain mounted during navigation. See [backgrounds.md](backgrounds.md).

Protected-document routes use local browser decryption on static hosting. They have no server authorization boundary.

Typed setting updates use a union of complete scene/key/value tuples. Dynamic editor events enter through a registry adapter that verifies the key and primitive type. Persisted experimental values remain separate from renderer runtime clamping. Compile-time negative cases live in `tests/types/backgroundSettings.ts` and are included by the tooling typecheck.

The cooling diagram measures DOM ports in CSS pixels and maps them to a 1000 × 700 design space. Pure routing and corner geometry live in `tubeGeometry.ts`. One post-flush root watcher owns its ResizeObserver and disconnects it on root replacement or unmount. Geometry and fluid animation keep their existing visual behavior.

Links share an exclusive internal-route or external-href contract. Navigation identity uses the stable translation key, not translated display text. Active-state comparison uses canonical router paths, removing locale prefixes, trailing slashes, query strings and hashes. The router already handles the deployment base path; the canonical helper does not strip it again.
