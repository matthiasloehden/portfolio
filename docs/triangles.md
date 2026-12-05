# Triangles

The work page uses a Canvas2D triangle pattern. Pointer movement adds a highlight trail, clicks add a pulse, and scrolling keeps effects aligned with document content.

[TriangleBackground.vue](../app/components/backgrounds/triangles/TriangleBackground.vue) owns input and scheduling. [TriangleRenderer.ts](../app/components/backgrounds/triangles/TriangleRenderer.ts) owns projection, visible tiles, reusable paths and drawing. Public controls live in [triangles.ts](../app/config/backgrounds/definitions/triangles.ts); internal composition and quality thresholds live in [config.ts](../app/components/backgrounds/triangles/config.ts).

The viewport-sized canvas draws a rotated document-space grid. Pointer projection undoes screen translation and rotation before adding document scroll. Only visible tiles and overscan cells are generated. Stable seeds preserve tile appearance across window rebuilds.

[TriangleHighlightTrail.ts](../app/components/backgrounds/triangles/TriangleHighlightTrail.ts) bounds highlights by insertion order. Backdated clicks and segments need not have sorted timestamps. Expiry compacts all live entries in place and expires exact lifetime equality. Long segments generate only the final samples that can fit, while retaining their original interpolation and time offsets.

The preset controls density and render resolution until explicitly overridden. Inactive scenes retain resources and draw static scroll-synchronization frames without advancing idle time or adding highlights. Reduced motion keeps a static composition. Touch highlights remain scene-specific. See [backgrounds.md](backgrounds.md).
