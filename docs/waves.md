# Wave Grid

The home page uses a Three.js line grid. Shader motion supplies the idle effect. Pointer movement, clicks, touch and scrolling add fading ripples. Scene-specific colors and motion parameters remain unchanged.

| Module | Responsibility |
| --- | --- |
| [WaveBackground.vue](../app/components/backgrounds/wave/WaveBackground.vue) | Input policy, lifecycle and scheduling |
| [WaveRenderer.ts](../app/components/backgrounds/wave/WaveRenderer.ts) | GPU resources, pointer projection and trail upload |
| [geometry.ts](../app/components/backgrounds/wave/geometry.ts) | Grid topology and typed attributes |
| [WaveInteractionTrail.ts](../app/components/backgrounds/wave/WaveInteractionTrail.ts) | Bounded effects and expiry |
| [wave.ts](../app/config/backgrounds/definitions/wave.ts) | Public defaults, ranges and preset values |
| [config.ts](../app/components/backgrounds/wave/config.ts) | Internal constants and adaptive thresholds |

## Geometry and memory

Each axis has at least one interval, including when its extent is smaller than the selected spacing. Exact segment counts determine the final Float32 position and strength buffers. BufferAttribute uses those arrays directly. There are no boxed intermediate arrays or per-segment tuples.

At the maximum extent and minimum spacing/step, geometry contains 2,505,000 vertices and about 38.2 MiB of raw attributes before GPU copies. This is an allocation calculation, not a measured device-performance result. Experimental combinations remain available. Only extent, grid spacing and vertex spacing rebuild geometry. Replaced geometry is disposed; uniform changes reuse it.

## Trail encoding and time

Each RGBA8 texel stores normalized world X, world Z, age and velocity-derived ripple strength. The shader decodes X/Z using the grid extent and reads a bounded number of points. Byte encoding avoids larger floating-point uploads.

Effects retain insertion order for capacity eviction. Layered ripples can append backdated points, so expiry compacts all survivors in place without sorting. Wave retains exact lifetime equality. No new array is allocated for expiry.

Only continuous scene frames advance the idle phase. Theme and resize frames reuse that phase. Stopping the loop resets its timestamp baseline. Ripple age uses monotonic browser milliseconds. Wave retains its own touch effects; the particle tap classifier does not apply here.

## Lifecycle

The preset controls vertex spacing, trail capacity and pixel ratio unless explicitly overridden. Inactive scenes retain resources and stop continuous rendering. Reduced motion keeps a static frame. Context loss blocks drawing and settings rebuilds until restoration. See [backgrounds.md](backgrounds.md) for shared policy.
