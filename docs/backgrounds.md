# Background architecture

| Scene | Default page | Backend | Details |
| --- | --- | --- | --- |
| Wave Grid | Home | Three.js / WebGL2 | [Wave Grid](waves.md) |
| Triangles | Work | Canvas2D | [Triangles](triangles.md) |
| Living Mesh | Academic | Canvas2D | [Living Mesh](living-mesh.md) |
| Particles | Personal | Three.js / GPGPU | [Particles](particles.md) |

[selection.ts](../app/config/backgrounds/selection.ts) owns route-aware selection. Renderer backends, scene-specific colors, quality values and experimental controls are preserved.

## Ownership

Scene components own reactive props, input, environment listeners and scheduling. Renderers own drawing resources. Simulation and pure trail/geometry modules stay independent of Vue. Small shared helpers cover environment signals, frame scheduling, resize, WebGL context lifecycle and performance policy. There is no generic renderer base class.

Equivalent lifecycle methods use `create`, `setSettings`, `setTheme`, `resize`, `getPerformanceStats` and `dispose`. Render arguments remain scene-specific. The shared renderer contract stays small because Canvas2D and GPU resources have different lifetimes.

## Mounted, active and paused

[BackgroundOrchestrator.vue](../app/components/layout/BackgroundOrchestrator.vue) loads the selected scene, then prepares the others sequentially through the idle queue. It retains mounted canvases to avoid blank crossfades and repeated CPU/GPU allocation. Selecting `none` hides every scene and stops continuous rendering; preparation still runs.

```mermaid
stateDiagram-v2
  [*] --> Unmounted
  Unmounted --> Retained: selected or idle preparation
  Retained --> Active: selected and motion allowed
  Active --> Retained: inactive, hidden or reduced motion
  Active --> ContextLost: WebGL loss
  Retained --> ContextLost: WebGL loss
  ContextLost --> Retained: fresh initialization after restoration
  ContextLost --> Disposed: actual unmount
  Retained --> Disposed: actual unmount
  Active --> Disposed: actual unmount
```

A scene can be mounted without being active or visible. A paused scene retains resources. A disposed scene has released them. Ordinary scene changes do not dispose resources.

| Inactive work | Wave | Particles | Mesh | Triangles |
| --- | --- | --- | --- | --- |
| Retain initialized resources | Yes | Yes | Yes | Yes |
| Continuous rendering/simulation | No | No | No | No |
| New interaction effects | No | No | No | No |
| Static document-scroll alignment | No | No | Yes | Yes |
| Necessary theme/resize frame | Yes | Yes | Yes | Yes |

Static frames do not advance idle time or generate impulses. Ignored particle input cannot draw or compute. Environment changes reset input baselines and transient effects. Background idle, movement, click and scroll are separate channels; application reduced motion is a separate constraint.

Rejected imports release their prewarm slot and produce an inert failure element. A one-shot 10-second ready timeout also releases a slot whose component never reports readiness. The queue does not retry failed imports or discard mounted scenes. This timeout is a recovery bound, not a quality threshold.

## Settings and quality

[settingsRegistry.ts](../app/config/backgrounds/settingsRegistry.ts) combines public definitions from `app/config/backgrounds/definitions`. Per-scene `config.ts` files contain internal rendering constants.

```mermaid
flowchart LR
  Override[Explicit override] --> Resolve[Registry resolution]
  Preset[Current preset] --> Resolve
  Default[Scene default] --> Resolve
  Resolve --> Editor[Editor values and markers]
  Resolve --> Bounds[Final runtime bounds]
  Bounds --> Renderer[Scene renderer]
```

An explicit override wins over a preset value; otherwise the scene default applies. Recommended slider bounds, experimental numeric inputs, preset values and runtime bounds serve different purposes. Sliders preserve the intended 15% extreme zones and independent preset markers. Number inputs reconcile committed values after parent validation without correcting partial input while typing.

Automatic quality uses existing coarse-pointer, viewport and hardware hints. Sampling uses actual render timestamps, including sustained intervals above 100 ms. Known pauses reset the frame baseline, and the first resumed frame contributes no interval. Baseline reset does not change quality. Existing warm-up/window sizes, manual modes and downward-only adaptation remain unchanged.

Resolved quality is functional state, separate from optional diagnostics. It is published at initialization/activation, mode changes and adaptation. Inactive events cannot replace active state. Automatic sampling continues with the overlay hidden; periodic renderer-detail snapshots are built only when requested.

## Resize, coordinates and units

ResizeObserver, viewport/orientation events and a re-armed DPR media query share one frame request. Initial layout remains immediate. Unchanged buffers and camera inputs are retained. Mesh also tracks document-height changes independently. No DPR polling is used.

| Boundary | Coordinates or units |
| --- | --- |
| Browser input and layout | CSS pixels |
| Drawing buffers | CSS dimensions × effective DPR |
| Mesh | Document CSS pixels, including vertical scroll |
| Triangles | Rotated document coordinates |
| Wave | World-space x/z plane |
| Particles | Normalized coordinates, with aspect-scaled horizontal extent |

Frame timestamps and diagnostic thresholds use milliseconds. Particle integration and decay time constants use seconds. Serialized settings retain their existing units and names.

Layout breakpoints (420/620/820 CSS px), Mesh/Triangle composition (640/1000), Wave's camera threshold (720), and initial quality heuristics (820 × 620 plus hardware/pointer signals) serve independent purposes. They do not need identical values. See [testing.md](testing.md) for software-rendering and physical-device limits.
