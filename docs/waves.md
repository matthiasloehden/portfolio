# Wave Grid

The home page uses an interactive WebGL line grid behind the main content. Slow shader motion keeps the scene alive,
while pointer movement, clicks, touch gestures, and scrolling create fading ripples.

## Runtime structure

- `WaveBackground.vue` owns Vue props, browser events, lifecycle, and adaptive performance.
- `WaveRenderer.ts` owns the Three.js scene, line geometry, shader material, and drawing resources.
- `geometry.ts` builds the configurable grid lines.
- `shaders.ts` contains the visual motion and interaction response.
- `settings.ts` defines public controls, defaults, performance values, and runtime limits.

Pointer samples are stored as a short trail and uploaded to the shader in one compact texture. Settings that affect
geometry rebuild the lines; theme and motion changes only update existing shader state.

High, medium, and low presets adjust vertex spacing, trail capacity, and pixel ratio unless a visitor has overridden a
field. Reduced motion keeps a static frame,
hidden tabs pause rendering, and WebGL context loss activates the CSS fallback until resources are restored.

Internal rendering constants and adaptive thresholds live in `config.ts`; editable values live in `settings.ts`.

## Geometry boundaries and allocation

Each grid axis has at least one interval, including when its extent is smaller than the selected spacing. Segment counts determine exact position and strength buffer sizes before allocation. Attributes use those Float32 arrays directly; no boxed intermediate arrays or per-segment tuples are required. Vertex order and every-fifth-line strength remain unchanged.

At the maximum extent and minimum spacing/step, geometry contains 2,505,000 vertices and about 38.2 MiB of raw attributes before GPU copies. Experimental combinations remain available. Only extent, grid spacing and vertex spacing rebuild geometry; uniform changes reuse it. Replaced geometry is disposed.

Trails preserve insertion order for capacity eviction. Layered effects can insert older timestamps after newer ones, so expiry compacts all surviving points in place without sorting. Wave retains points at exact lifetime equality; Triangles expires them. Long triangle segments generate only the final samples that can fit in the bounded trail.

Only continuous scene frames advance the idle phase. Theme and resize frames reuse that phase. Stopping the loop resets its timestamp baseline, so restoration cannot add a hidden-tab interval. Ripple age remains based on its insertion timestamp.
