<script setup lang="ts">
import { createConnectionPoints, createRoundedPath, type Point } from './tubeGeometry';
import type { TubeConnection } from './types';

const props = defineProps<{
  root: HTMLElement | null;
  connections: TubeConnection[];
}>();

const paths = ref<string[]>([]);

function getPortPoint(root: HTMLElement, id: string): Point | null {
  const element = root.querySelector<HTMLElement>(`[data-port="${id}"]`);

  if (!element) {
    return null;
  }

  const rootRect = root.getBoundingClientRect();
  const portRect = element.getBoundingClientRect();

  if (!rootRect.width || !rootRect.height) {
    return null;
  }

  const centerX = portRect.left - rootRect.left + portRect.width / 2;

  const centerY = portRect.top - rootRect.top + portRect.height / 2;

  // Ports are measured in CSS pixels; design coordinates keep paths stable as the diagram scales.
  return {
    x: centerX * (1000 / rootRect.width),
    y: centerY * (700 / rootRect.height),
  };
}

function updatePaths() {
  const root = props.root;

  if (!root) {
    paths.value = [];
    return;
  }

  paths.value = props.connections.flatMap((connection) => {
    const start = getPortPoint(root, connection.from);
    const end = getPortPoint(root, connection.to);

    if (!start || !end) {
      return [];
    }

    const points = createConnectionPoints(start, end, connection);

    return [createRoundedPath(points)];
  });
}

watch(
  () => props.root,
  (root, _previous, onCleanup) => {
    if (!import.meta.client || !root) {
      paths.value = [];
      return;
    }
    // One post-flush watcher owns the observer; no async setup can outlive cleanup.
    const observer = new ResizeObserver(updatePaths);
    onCleanup(() => observer.disconnect());
    observer.observe(root);
    updatePaths();
  },
  { immediate: true, flush: 'post' },
);

watch(() => props.connections, updatePaths, { deep: true, flush: 'post' });
</script>

<template>
  <svg
    class="loop-tubing"
    viewBox="0 0 1000 700"
    preserveAspectRatio="none"
    aria-hidden="true"
  >
    <g
      v-for="(path, index) in paths"
      :key="index"
    >
      <path
        class="tube tube-base"
        :d="path"
      />

      <path
        class="tube tube-flow"
        :d="path"
      />
    </g>
  </svg>
</template>

<style scoped>
.loop-tubing {
  position: absolute;
  z-index: 5;
  inset: 0;
  width: 100%;
  height: 100%;
  overflow: visible;
  pointer-events: none;
}

.tube {
  fill: none;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.tube-base {
  stroke: var(--line-strong);
  stroke-width: 4;
}

.tube-flow {
  stroke: var(--primary-bright);
  stroke-width: 2;
  stroke-dasharray: 2 12;
  filter: drop-shadow(0 0 5px var(--primary));
  animation: coolant-flow 2s linear infinite;
}

@keyframes coolant-flow {
  to {
    stroke-dashoffset: -98;
  }
}

@media (prefers-reduced-motion: reduce) {
  .tube-flow {
    animation: none;
  }
}
</style>
