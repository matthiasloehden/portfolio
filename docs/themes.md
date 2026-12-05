# Themes and persistence

Color mode, preset, fonts and explicit color overrides are independent preferences. Changing a preset preserves overrides. Dark mode and Arctic are the product defaults; system mode, light mode, automatic per-page presets and random selection are explicit choices.

## Source of truth

| Module | Responsibility |
| --- | --- |
| [definitions.ts](../app/config/themes/definitions.ts) | Complete palettes, token mappings and font definitions |
| [selection.ts](../app/config/themes/selection.ts) | Default, per-page and stable random selection |
| [settings.ts](../app/domain/themes/settings.ts) | Untrusted-value validation and palette resolution |
| [updates.ts](../app/domain/themes/updates.ts) | Immutable theme edits |
| [versioning.ts](../app/domain/displayPreferences/versioning.ts) | Storage keys and supported versions |
| [schema.ts](../app/domain/displayPreferences/schema.ts) | Complete document decoding and encoding |
| [displayPreferencesStorage.ts](../app/utils/displayPreferencesStorage.ts) | Browser storage and migration cleanup |

An explicit color override wins over the selected preset for its active mode. Light and dark overrides are stored separately. Hex inputs accept RGB and RGBA; valid values normalize to lowercase.

## First paint and runtime

[themeInitialization.ts](../app/utils/themeInitialization.ts) applies theme tokens synchronously before hydration to prevent a flash of the default theme. [documentAcceptance.ts](../app/domain/displayPreferences/documentAcceptance.ts) supplies the same self-contained acceptance predicate to that script and the runtime decoder. The script embeds small acceptance rules, not the scene settings registry. Incomplete documents are rejected before theme settings are read.

Random selection uses one seed that hydration reuses. Selecting Random draws a new seed. While Random remains selected, each completed page transition draws another seed. Reloading the document also draws a new seed during bootstrap. Color-mode, font and override edits reuse the current seed; a new draw may select the same preset. [themeRuntime.ts](../app/utils/themeRuntime.ts) applies subsequent changes and preserves View Transitions. A per-document generation guard prevents an older asynchronous callback from overwriting a newer selection.

Tailwind utilities use semantic CSS variables. The initial dark/light CSS fallbacks match Arctic, allowing byte-alpha quantization differences. Scene renderers read semantic colors but retain their intentional scene-specific opacity and fallback values. No palette unification is required.

## Fonts and UI

Heading and body fonts are independent. Barlow Condensed, Inter and the fixed IBM Plex Mono interface font are self-hosted. Optional families load from Google Fonts when selected. The registry is the authoritative list of available families.

The eager DisplaySettings shell owns dismissal, trigger focus and idle loading. Its lazy Panel owns internal page navigation and reset. ThemeSettingsSection connects preference actions; ThemeSettingsFields renders grouped controls. Generic select and color inputs keep their own keyboard and draft contracts. Select arrows change the active option; Enter commits, Escape cancels, and Tab/outside click commit without stealing focus.

## Storage failure and compatibility

The default factory serves reset, dirty-state detection and persistence fallbacks. Only explicit scene overrides are persisted. Legacy keys are removed only after the replacement write succeeds. A failed write leaves migrated values usable in memory and preserves legacy input for a later successful migration.

An unsupported future document is preserved. This client uses defaults and does not replace that document after local edits. Explicit reset removes it and permits persistence again. The separate color-mode key keeps its existing behavior. Browser storage failures remain non-fatal.

See [architecture.md](architecture.md) for app-scoped state and browser-handle ownership, and [testing.md](testing.md) for verification responsibilities.
