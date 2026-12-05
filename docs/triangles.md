# Triangles

The work page uses an animated Canvas2D triangle pattern. Pointer movement draws a short highlight trail, clicks create
a focused pulse, and scrolling keeps the interaction aligned with page content.

## Runtime structure

- `TriangleBackground.vue` owns Vue props, browser events, lifecycle, and frame scheduling.
- `TriangleRenderer.ts` owns grid generation, pointer projection, drawing, and Canvas2D resources.
- `config.ts` defines internal visual behavior and adaptive quality thresholds.
- `settings.ts` defines public controls, defaults, performance values, and runtime limits.

The renderer generates only the geometry required around the viewport. Stable seeds ensure that regenerated tiles keep
the same appearance while the page moves. Reusable Canvas paths avoid rebuilding identical triangle shapes per tile.

Reduced motion preserves the composition without continuous animation. Inactive scenes pause their loop but remain
mounted so switching backgrounds does not introduce an empty frame.

The performance preset controls triangle density and render resolution until a visitor explicitly overrides either
field. Other appearance and interaction controls retain their scene defaults.

Trails preserve insertion order for capacity eviction. Layered effects can insert older timestamps after newer ones, so expiry compacts all surviving points in place without sorting. Wave retains points at exact lifetime equality; Triangles expires them. Long triangle segments generate only the final samples that can fit in the bounded trail.
