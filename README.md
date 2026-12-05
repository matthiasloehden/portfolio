# Matthias Löhden — Portfolio

[![CI/CD](https://github.com/matthiasloehden/portfolio/actions/workflows/ci-cd.yml/badge.svg)](https://github.com/matthiasloehden/portfolio/actions/workflows/ci-cd.yml)

A static Nuxt portfolio and public software engineering work sample. It uses Vue, strict TypeScript, Tailwind CSS, Canvas2D, Three.js and GPU particle simulation.

[Live portfolio](https://matthiasloehden.github.io/portfolio/)

## Start development

```sh
yarn install
yarn dev
```

Use the Node and Yarn versions declared in [package.json](package.json). See [testing](docs/testing.md) for quality checks, generated-artifact browser mode and physical-device procedures.

## Engineering guide

| Guide | Purpose |
| --- | --- |
| [Architecture](docs/architecture.md) | Module boundaries and application/browser ownership |
| [Engineering conventions](docs/engineering.md) | Naming, imports, types, lifecycle and technical writing |
| [Style guide](docs/styleguide.md) | Existing visual system, responsive UI and accessibility |
| [Backgrounds](docs/backgrounds.md) | Retained scenes, settings, quality and rendering contracts |
| [Themes](docs/themes.md) | First paint, fonts, palettes and persistence |
| [Translations](docs/translations.md) | Locale bundles, fallback scope and content contracts |
| [Testing](docs/testing.md) | Automated checks, CI and verification limits |
| [Protected documents](docs/protected-documents.md) | Local encryption workflow and static-hosting security model |

Useful code entry points are [background orchestration](app/components/layout/BackgroundOrchestrator.vue), the [settings registry](app/config/backgrounds/settingsRegistry.ts), [theme validation](app/domain/themes/settings.ts), and [cooling geometry](app/components/personal/cooling/tubeGeometry.ts).

CI checks source and tests the generated artifact under its GitHub Pages base path. Deployment uses that same artifact and requires successful checks on `main`. Lighthouse and auto-fix remain manual workflows.

## Open source contributions

| Work | Status | Reference |
| --- | --- | --- |
| Smart-home control for `magic_mapper` | Merged | [Pull request #22](https://github.com/andrewfraley/magic_mapper/pull/22) |
| Lazy server support for Game-server panel | Open | [Pull request #128](https://github.com/discohaus/discopanel/pull/128) |
| Game-server plugin bug fix | Fixed | — |
