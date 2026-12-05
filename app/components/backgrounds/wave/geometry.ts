import * as THREE from 'three';

import type { WaveSettings } from '@/types/background';

export function createWaveGeometry(settings: WaveSettings): THREE.BufferGeometry {
  // Valid experimental sizes can be smaller than spacing. Each axis still needs one interval.
  const xLines = Math.max(1, Math.floor(settings.gridWidth / settings.gridSpacing));
  const zLines = Math.max(1, Math.floor(settings.gridDepth / settings.gridSpacing));
  const xSegments = Math.max(1, Math.ceil(settings.gridWidth / settings.vertexStep));
  const zSegments = Math.max(1, Math.ceil(settings.gridDepth / settings.vertexStep));
  const vertexCount = ((zLines + 1) * xSegments + (xLines + 1) * zSegments) * 2;
  // Allocate the final attributes once; extreme settings must not also create boxed JS arrays and tuples.
  const positions = new Float32Array(vertexCount * 3);
  const strengths = new Float32Array(vertexCount);
  let vertex = 0;

  function appendSegment(xStart: number, zStart: number, xEnd: number, zEnd: number, strength: number): void {
    const offset = vertex * 3;
    positions[offset] = xStart;
    positions[offset + 1] = 0;
    positions[offset + 2] = zStart;
    positions[offset + 3] = xEnd;
    positions[offset + 4] = 0;
    positions[offset + 5] = zEnd;
    strengths[vertex] = strength;
    strengths[vertex + 1] = strength;
    vertex += 2;
  }

  for (let zIndex = 0; zIndex <= zLines; zIndex += 1) {
    const z = -settings.gridDepth / 2 + (zIndex / zLines) * settings.gridDepth;
    const strength = zIndex % 5 === 0 ? 1 : 0.42;
    for (let segment = 0; segment < xSegments; segment += 1) {
      const xStart = -settings.gridWidth / 2 + (segment / xSegments) * settings.gridWidth;
      const xEnd = -settings.gridWidth / 2 + ((segment + 1) / xSegments) * settings.gridWidth;
      appendSegment(xStart, z, xEnd, z, strength);
    }
  }

  for (let xIndex = 0; xIndex <= xLines; xIndex += 1) {
    const x = -settings.gridWidth / 2 + (xIndex / xLines) * settings.gridWidth;
    const strength = xIndex % 5 === 0 ? 1 : 0.42;
    for (let segment = 0; segment < zSegments; segment += 1) {
      const zStart = -settings.gridDepth / 2 + (segment / zSegments) * settings.gridDepth;
      const zEnd = -settings.gridDepth / 2 + ((segment + 1) / zSegments) * settings.gridDepth;
      appendSegment(x, zStart, x, zEnd, strength);
    }
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute('aLineStrength', new THREE.BufferAttribute(strengths, 1));
  return geometry;
}
