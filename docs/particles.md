# Particle field

The Personal page uses a transparent Three.js particle field. Position and velocity update on the GPU. JavaScript supplies timing, normalized input and resolved settings. Half-Float targets store the simulation state. Idle forces recover a rotating ring after interaction.

## Ownership and state

| Module | Responsibility |
| --- | --- |
| [ParticleBackground.vue](../app/components/backgrounds/particles/ParticleBackground.vue) | Input activation, environment signals, timing and fallback |
| [InteractionManager.ts](../app/components/backgrounds/particles/InteractionManager.ts) | Gesture classification, baselines and channel decay |
| [ParticleRenderer.ts](../app/components/backgrounds/particles/ParticleRenderer.ts) | Camera, scene and simulation replacement |
| [ParticleSimulation.ts](../app/components/backgrounds/particles/ParticleSimulation.ts) | Compute variables, geometry, uniforms and draw material |
| [particles.ts](../app/config/backgrounds/definitions/particles.ts) | Public controls, presets and runtime bounds |
| [config.ts](../app/components/backgrounds/particles/config.ts) | Internal forces, time constants and quality thresholds |
| [shaders.ts](../app/components/backgrounds/particles/shaders.ts) | Velocity, position and point drawing programs |

Position and velocity are separate ping-pong compute variables. Their targets use Half-Float, which uses less storage than Float32 at lower precision. Initial seed textures use the library's input format. Quantization and GPU cost require measurement on physical devices.

Square textures have side length `ceil(sqrt(particleCount))`. Count changes detach and dispose the old simulation before creating its replacement. They reset particle state. There is no parallel full-size simulation or GPU readback. The compute renderer owns registered variables, seed textures and targets. Constructor failure releases unregistered textures separately. The simulation owns its draw geometry, material and scene attachment. A failed runtime rebuild stops the scene and uses the existing fallback.

## Forces and independent channels

The velocity shader combines curl flow with radial recovery toward a seed-dependent ring and tangential orbit. Pointer or scroll activity reduces idle recovery temporarily. Decaying interaction state allows that recovery to return. Movement repels and transfers velocity; click influence attracts near the current pointer. Scrolling adds a global vortex with a small opposing vertical bias.

Movement, click and scroll own separate momentum contributions. Disabling one clears only that contribution. Inactive, hidden, reduced-motion and context-lost scenes ignore new input and clear transient state. Reactivation invalidates the pointer sample and rebases scroll. Viewport changes and movement-channel changes also invalidate pointer samples. Click-only input never supplies a movement baseline. The canvas does not receive pointer events or block normal content.

## Touch intent

Mouse clicks act immediately. A primary touch starts a candidate, not attraction. Release creates the tap impulse only within 10 CSS px of its start. Excess movement, actual page scroll, cancellation, multi-touch, blur or deactivation cancels it. Listeners remain passive.

Ambiguous touch dragging does not create local wake; native scrolling owns that gesture. The scroll effect remains independent. Deliberate local touch dragging and anchored mouse attraction remain separate product decisions. Wave and Triangles have their own touch effects. Browser tests check native scrolling, tap attraction and interaction decay through the existing diagnostics overlay. Long-term ring recovery requires physical-device checks.

## Time and lifecycle

[ParticleFrameClock.ts](../app/components/backgrounds/particles/ParticleFrameClock.ts) resets only on actual loop transitions. Its first frame has zero delta. Repeated input does not reset a running clock. Interaction decay and both compute passes share a delta capped at 0.033 seconds. Performance sampling uses actual frame timestamps without that cap.

Inactive scenes retain resources but do not simulate. Static theme, resize and settings frames draw existing state without a compute pass. A settings change requests a new frame even when the loop is already paused. Context loss blocks drawing and rebuilds until fresh initialization on restoration. Optional boundary collisions reflect at viewport bounds; the default wraps in a larger area. Orientation changes update aspect uniforms without rebuilding textures. See [testing.md](testing.md) for physical-device verification.
