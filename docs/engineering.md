# Engineering conventions

This repository is a public work sample. Prefer small changes with clear ownership. Keep scene-specific behavior near its scene. Extract a shared component or helper when reuse or complexity justifies it.

## Language and naming

Write identifiers, comments and technical documentation in English. Use short active-voice sentences and one idea per sentence. Explain specialized terms on first use. These rules follow Simplified Technical English principles; they do not claim formal ASD-STE100 compliance. Visitor content remains localized.

Use PascalCase for Vue components and class modules, camelCase for function modules, `useFeature.ts` for composables, and feature-local `types.ts` and `config.ts`. Use `feature.spec.ts` for tests and kebab-case for Markdown.

## Dependencies and types

Use `@/` for application imports across features. Use relative imports inside a feature and its shared infrastructure. Standalone scripts and root configuration use runner-compatible relative paths. Group external dependencies, application dependencies and local dependencies in that order. Use type-only imports for types.

Use Nuxt auto-imports in components and composables. Modules that run independently of Nuxt, including tests and renderer infrastructure, import their dependencies explicitly. Explicit component imports are appropriate for generic components and lazy boundaries.

Use the Vue Composition API with typed props and emits. Keep TypeScript strict. Validate untrusted storage and dynamic registry input at the domain boundary. Preserve the relationship between a setting key and its value type. Keep necessary type assertions small and explain a lost correlation when it is not apparent.

## Ownership and performance

Each listener, observer, scheduled callback and GPU resource has one owner that releases it. Initialization and cleanup must tolerate partial failure. Report renderer failures through the existing fallback boundary. Storage failure must not prevent use of the application.

Retain initialized background canvases across scene changes. This avoids blank transition frames and repeated CPU/GPU allocation. Inactive scenes retain resources but stop continuous rendering and input effects. Mesh and Triangles also need static frames to stay aligned with document scroll. Do not advance simulation time during a static frame.

Avoid recurring allocations and redundant drawing in frame callbacks. Preserve Canvas2D, Three.js, Half-Float particle state, existing quality presets and explicit overrides. Recommended slider ranges, experimental inputs, preset values and runtime bounds have different purposes.

## Comments, documentation and verification

Comments explain ownership, invariants, constraints and trade-offs that code cannot express. Do not narrate assignments or method order. Keep useful existing explanations. Do not invent historical reasons.

Keep documentation with the change it describes. Prefer source links to duplicate default values. Use diagrams for data flow and tables for lookup. Visual conventions belong in [styleguide.md](styleguide.md).

Use the existing Yarn, Nuxt, Oxc, Vitest and Playwright tools. Add focused regression tests for changed behavior. Review complete diffs and whitespace before coherent Conventional Commits. Report checks that could not run, including physical-device limitations.

## Development file watching

Vite currently polls at a 1000 ms interval. The checkout uses a mounted Windows filesystem, but the original reason for this setting is not recorded. Retain the current behavior until native file events are verified in the supported development environments. This setting does not affect the generated site.
