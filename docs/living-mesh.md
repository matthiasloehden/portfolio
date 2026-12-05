# Living Mesh

The Academic page uses a Canvas2D mesh with shared vertices. Deterministic oscillations change connected triangles without regenerating random geometry each frame.

The canvas covers the viewport; geometry uses document coordinates. Only visible rows and a buffer are stored. The buffer is the larger of the configured viewport margin and the scaled pointer-wake radius plus drift allowance. The default is 380 CSS px, and larger interaction-radius settings can expand it. Stable global row/column seeds preserve geometry, tones and phases after a scroll-window rebuild. Memory does not grow with full document height.

Pointer activity creates an expanding radial wake that later contracts and fades. A smaller hover core remains near the resting cursor. Influence is computed once per vertex and reused by connected edges and nodes. Input remains on global passive listeners so the canvas does not block links or native scrolling.

[MeshBackground.vue](../app/components/backgrounds/mesh/MeshBackground.vue) owns input and lifecycle. [MeshRenderer.ts](../app/components/backgrounds/mesh/MeshRenderer.ts) owns drawing and windowing. Pure geometry lives in [meshGeometry.ts](../app/components/backgrounds/mesh/meshGeometry.ts). Public controls live in [mesh.ts](../app/config/backgrounds/definitions/mesh.ts); internal composition and palette constants live in [config.ts](../app/components/backgrounds/mesh/config.ts).

Inactive scenes and hidden pages stop continuous animation. Inactive canvases still synchronize document scroll for the next crossfade. Static frames do not advance idle time. Reduced motion resets interactions and keeps a static mesh. Density and pixel ratio follow the selected preset unless explicitly overridden. See [backgrounds.md](backgrounds.md).
