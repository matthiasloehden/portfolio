# Interactive particle background

The personal page uses a transparent, GPU-accelerated particle field behind the normal page content. Position and
velocity are updated on the GPU, while JavaScript supplies timing and normalized interaction data.

## Runtime structure

- `ParticleBackground.vue` owns Vue props, browser lifecycle, adaptive performance, and failure recovery.
- `InteractionManager.ts` normalizes pointer, click, touch, and scroll input and decays each channel independently.
- `ParticleRenderer.ts` owns the camera, scene, particle-count rebuilds, and the public renderer contract.
- `ParticleSimulation.ts` owns GPGPU textures, particle geometry, shader uniforms, and simulation resources.
- `ThreeBackgroundRenderer.ts` provides the WebGL2/Three.js setup shared with Wave Grid.
- `config/backgrounds/definitions/particles.ts` defines public controls, defaults, performance values, and runtime limits.

The velocity shader combines a slow curl field with radial pointer repulsion, directional velocity transfer, and a
tangential vortex. Clicking applies a short attraction impulse. Scroll velocity contributes a damped global impulse,
including on touch devices where native scrolling may cancel pointer input. The canvas uses `pointer-events: none`, so it
never blocks links or browser gestures. An optional boundary-collision mode reflects particles at the visible viewport
edges; the default mode continues to wrap them in a slightly larger simulation area.

## Performance and fallback behavior

The high, medium, and low presets use 50,176, 25,600, and 12,544 particles respectively. The particle-count setting can
override these values and rebuilds the square GPGPU state texture when changed. Auto mode selects an initial
preset from viewport, pointer, and CPU hints, then steps down after sustained slow frame windows. Performance-aware
public settings such as the pixel-ratio cap follow that preset unless a visitor has overridden the field.

Reduced motion produces a static frame, hidden tabs stop rendering, and inactive scenes stay mounted but pause their
loop for flash-free background changes. WebGL context loss shows the CSS fallback and recreates the renderer after
restoration. The settings panel can select a fixed preset or auto mode and enable the shared performance overlay.

Internal configuration lives in `config.ts`, editable values live in the background settings definition, and shader
source lives in the adjacent `shaders.ts` file.

## Touch intent

Mouse clicks still act immediately and follow the current pointer. A primary touch starts a tap candidate. Release creates click attraction only within 10 CSS px of the starting point. Movement beyond that distance, actual page scroll, cancellation, a second touch, blur or deactivation cancels the candidate. Listeners remain passive.

Touch dragging does not create local particle wake while its intent is ambiguous; native scrolling owns that gesture. The scroll channel remains independent. This conservative policy avoids finger-centered attraction during scrolling. Deliberate local touch dragging and anchored mouse attraction remain separate product decisions. Wave and Triangles retain their own touch effects. Physical mobile checks are still required.

## Simulation time

The frame clock resets only when the loop starts or stops. Its first frame has zero delta. Repeated input does not reset a running clock. Interaction decay and both GPU passes use the same delta, capped at 0.033 seconds by a shared constant. Performance sampling uses actual frame timestamps, without this cap. Resume cannot integrate a hidden-tab gap.

## GPU ownership and rebuilds

Particle state uses square ping-pong textures with side length `ceil(sqrt(particleCount))`. The compute targets use Half-Float; initial seed textures use the library's input format. Count changes release the previous simulation before allocating its replacement. They reset particle state. There is no parallel full-size simulation or GPU readback.

The compute renderer owns registered variables, their initial textures and render targets. Construction failure releases unregistered textures separately. Geometry, draw material and scene attachment belong to the simulation. A failed runtime rebuild stops the scene and uses the existing fallback. Context restoration creates fresh resources. Ordinary scene changes retain resources.
