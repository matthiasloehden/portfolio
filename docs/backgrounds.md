# Background architecture

The portfolio has four ambient scenes:

| Scene | Renderer | Description | Details |
| --- | --- | --- | --- |
| Wave Grid | WebGL2 | Interactive line grid | [Wave Grid](waves.md) |
| Particles | WebGL2 | GPU-accelerated particle field | [Particles](particles.md) |
| Triangles | Canvas2D | Animated geometric pattern | [Triangles](triangles.md) |
| Living Mesh | Canvas2D | Animated connected mesh | [Living Mesh](living-mesh.md) |

## Ownership boundaries

Each scene follows the same four-part structure:

1. `*Background.vue` owns reactive props, browser input, mount/unmount behavior, and performance-mode changes.
2. `*Renderer.ts` owns drawing resources, theme application, resizing, diagnostics, and scene-specific rendering.
3. `config/backgrounds/definitions/*.ts` declares public defaults, editor metadata, performance values, and renderer safety limits.
4. `config.ts` and `types.ts` contain internal constants and scene-specific TypeScript contracts.

Renderers implement the shared `BackgroundRendererContract`, which requires typed theme updates and base diagnostics.
Every quality preset extends `BackgroundQualityPreset`, so its ID and slow-frame threshold cannot drift between scenes.
Specialized internal values such as particle simulation resolution remain local.

The system uses composition rather than a renderer base class. Canvas2D, shader lines, and GPGPU simulations do not
share meaningful resource creation or frame APIs. Small shared controllers capture the behavior that is genuinely
identical:

| Shared module | Responsibility |
| --- | --- |
| `BackgroundEnvironment` | Theme, reduced-motion, and document-visibility signals |
| `BackgroundPerformanceRuntime` | Preset selection, frame sampling, and normalized overlay data |
| `BackgroundResizeController` | Element, viewport, orientation, and DPR-sensitive resize signals |
| `AnimationFrameScheduler` | A single pending RAF slot for Canvas2D scenes |
| `ThreeBackgroundRenderer` | WebGL2 context creation and common Three.js renderer ownership |
| `WebGLContextLifecycle` | Context-loss detection and renderer recreation callbacks |
| `useBackgroundCanvas` | Reactive canvas and fallback error state |

## Settings flow

[`settingsRegistry.ts`](../app/config/backgrounds/settingsRegistry.ts) is the code entry point for configurable
background behavior. It combines the four scene-owned definitions behind one typed API. The display editor, persistence
adapter, and scene controllers all consume that API rather than maintaining parallel control lists, defaults, and
validators.

Only values explicitly changed by a visitor are persisted. An effective value is resolved in this order:

1. An explicit visitor override.
2. The active high, medium, or low performance value, when the setting defines one.
3. The scene default.

The number editor deliberately permits experimental values outside its recommended slider range. Before a value reaches
a renderer, the registry applies a separate, wider runtime safety range. This keeps the interface flexible without
allowing invalid geometry sizes, texture capacities, or render resolutions.

The slider keeps the recommended range visually prominent and uses its remaining width for more extreme values. When a
runtime boundary removes one extreme side, that space is reassigned to the other side. Performance values remain
independent markers; the active preset and all concrete preset values are shown without redefining what is recommended.
Boolean scene settings use accessible switches and follow the same override, persistence, and reset flow.

Display preferences are written as one versioned document by
[`displayPreferencesStorage.ts`](../app/utils/displayPreferencesStorage.ts). It validates untrusted browser storage and
migrates the earlier multi-key settings format once. Vue state and DOM effects remain isolated in
[`useDisplayPreferences.ts`](../app/composables/useDisplayPreferences.ts).

## Orchestration and transitions

`useDisplayPreferences.ts` resolves the active scene from the route and saved preference. Automatic selection follows the
current page; random selection draws one of the four scenes and stays stable until it is selected again or navigation
changes the page. `BackgroundOrchestrator.vue` presents that resolved scene. The active async scene loads with hydration.
After the initial page has painted, Nuxt lazy-loads and mounts the remaining scenes through a shared idle queue. The queue
waits for one scene to finish its initial setup before scheduling the next idle mount, avoiding overlapping Canvas or
WebGL initialization phases on the main thread. All four then remain mounted because destroying and recreating a canvas
can produce an empty white frame. CSS opacity performs the crossfade, while inactive scenes stop continuous rendering.
Scroll-dependent Canvas2D scenes still draw a cheap synchronization frame so their first visible frame is current.

Animation channels are independent: idle motion, cursor movement, cursor click, and scroll response can each be
disabled. `prefers-reduced-motion` suppresses motion at the shared environment boundary without changing saved user
preferences.

## Adaptive quality and diagnostics

Every scene defines high, medium, and low presets. Auto mode chooses an initial level from coarse-pointer, viewport, and
hardware-concurrency hints. `AdaptivePerformanceManager` samples sustained frame windows and only steps downward after
repeated slow results; it does not oscillate quality during short frame spikes.

Performance-aware public settings follow the same precedence rule described above. Changing the performance mode updates
their controls immediately unless the visitor has explicitly overridden a field. Thin slider markers show the available
low, medium, and high values, and the field reset returns control to the performance system.

The shared overlay receives normalized resolution, DPR, mode, preset, FPS, and frame time fields. Each renderer adds a
small set of scene-specific diagnostics. Inactive scene frames are excluded from adaptive measurements.

## Retained scene lifecycle

Mounted scenes retain their canvases and resources. This avoids blank crossfade frames and repeated CPU/GPU allocation. Active and visible are separate from mounted. Inactive, hidden, reduced-motion and context-lost scenes do not collect particle input or run continuous simulation. A disposed scene has released its resources.

| Static work while inactive | Wave | Particles | Mesh | Triangles |
| --- | --- | --- | --- | --- |
| Theme and resize synchronization | Yes | Yes | Yes | Yes |
| Document scroll synchronization | No | No | Yes | Yes |

Selecting `none` hides all scenes and stops continuous rendering. The sequential idle prewarm policy still prepares resources. Background idle, movement, click and scroll are independent scene channels. Application reduced motion suspends all scene motion. Static synchronization must not advance idle time or create interaction impulses.

Resize signals share one animation-frame request. A resolution media query detects DPR changes even when the CSS box does not change. Scene initialization still performs immediate layout. Drawing buffers change only when their dimensions or effective DPR change; camera and geometry updates have separate inputs. Mesh also tracks document height independently.

Frame sampling uses actual render timestamps, including sustained intervals above 100 ms. Scene owners reset the baseline on known pauses and loop transitions; the first resumed frame contributes no interval. Resetting the baseline does not change quality. Existing warm-up/window sizes, manual presets and downward-only adaptation remain unchanged.

Resolved quality is published on scene initialization/activation, mode changes and adaptation. The settings editor uses that state independently of the overlay. Frame sampling continues in automatic mode with diagnostics hidden. Periodic renderer-detail snapshots are created only when the overlay is enabled; events from inactive scenes cannot replace active state.

## Units and independent breakpoints

| Boundary | Coordinates or units |
| --- | --- |
| Pointer events and layout | CSS pixels |
| Canvas drawing buffer | CSS size × effective device-pixel ratio |
| Mesh | Document CSS pixels; vertical position includes scroll |
| Triangles | Rotated document coordinates; pointer projection undoes translation and rotation |
| Wave | World-space x/z plane, projected through the camera |
| Particles | Normalized simulation space; horizontal extent follows viewport aspect |
| Cooling | 1000 × 700 design units mapped from measured DOM ports |

Frame timestamps and diagnostic thresholds use milliseconds. Particle integration and decay time constants use seconds. Serialized scene settings keep their existing names and units.

Layout breakpoints (420/620/820 CSS px), Mesh/Triangle composition breakpoints (640/1000), Wave's camera threshold (720), and initial quality heuristics (820 × 620 plus hardware/pointer signals) serve independent purposes. They do not need identical values. Renderer lifecycle uses `create`, `setSettings`, `setTheme`, `resize`, `getPerformanceStats` and `dispose`; render arguments remain scene-specific.

Number fields retain partially typed input until commit. On change or blur they restore invalid/empty input and reconcile with the parent's committed value after validation. The generic field does not own scene bounds. Experimental values, recommended slider ranges and final renderer bounds remain distinct.

A rejected scene-module import completes its prewarm slot and yields an inert failure element. A one-shot 10-second ready timeout also releases a slot whose component never reports readiness. The queue does not retry failed imports or discard mounted scenes. The timeout is a recovery bound, not an animation or quality threshold.
