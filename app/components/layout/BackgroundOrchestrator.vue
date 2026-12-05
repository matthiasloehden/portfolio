<!--
  Loads the active scene with hydration, prewarms the others during idle, and
  keeps mounted canvases to avoid blank crossfades and repeated GPU allocation.
  Selecting none still permits preparation, but no scene runs continuously.
-->
<script setup lang="ts">
import type { Component } from 'vue';

import PerformanceStatsOverlay from '@/components/backgrounds/shared/PerformanceStatsOverlay.vue';
import {
  BACKGROUND_IDS,
  type BackgroundAnimationSettings,
  type BackgroundId,
  type BackgroundPerformanceSettings,
  type BackgroundPerformanceStats,
  type BackgroundQualityId,
  type BackgroundSettingOverridesMap,
} from '@/types/background';
import { enqueueIdleTask } from '@/utils/idleTask';

const props = defineProps<{
  background: BackgroundId | 'none';
  animations: BackgroundAnimationSettings;
  settingOverrides: BackgroundSettingOverridesMap;
  performance: BackgroundPerformanceSettings;
}>();

const { performanceStats, resolvedQualityPreset } = useBackgroundRuntimeStatus();
const initiallyMountedBackgrounds = props.background === 'none' ? [] : [props.background];
const mountedBackgrounds = shallowRef<ReadonlySet<BackgroundId>>(new Set(initiallyMountedBackgrounds));
const pendingBackgrounds: BackgroundId[] = [];
let prewarmingBackground: BackgroundId | undefined;
let cancelBackgroundPrewarm: (() => void) | undefined;
let prewarmTimeout: ReturnType<typeof setTimeout> | undefined;
const PREWARM_READY_TIMEOUT_MS = 10_000;

const SceneUnavailable = defineComponent({
  inheritAttrs: false,
  setup:
    (_props, { attrs }) =>
    () =>
      h('div', {
        class: attrs.class,
        'aria-hidden': 'true',
        'data-background-error': 'Scene module could not load',
      }),
});

function lazyScene(background: BackgroundId, load: () => Promise<{ default: Component }>) {
  return defineAsyncComponent(async () => {
    try {
      return (await load()).default;
    } catch {
      // A failed import must complete its queue slot. Ordinary navigation never retries or unmounts it.
      onBackgroundReady(background);
      return SceneUnavailable;
    }
  });
}
const WaveScene = lazyScene('wave', () => import('@/components/backgrounds/wave/WaveBackground.vue'));
const ParticleScene = lazyScene('particles', () => import('@/components/backgrounds/particles/ParticleBackground.vue'));
const TriangleScene = lazyScene('triangles', () => import('@/components/backgrounds/triangles/TriangleBackground.vue'));
const MeshScene = lazyScene('mesh', () => import('@/components/backgrounds/mesh/MeshBackground.vue'));

function mountBackground(background: BackgroundId): void {
  if (mountedBackgrounds.value.has(background)) return;
  mountedBackgrounds.value = new Set([...mountedBackgrounds.value, background]);
}

function isSceneMounted(background: BackgroundId): boolean {
  return mountedBackgrounds.value.has(background);
}

function isSceneActive(background: BackgroundId): boolean {
  return props.background === background;
}

function setPerformanceStats(background: BackgroundId, stats: BackgroundPerformanceStats): void {
  if (isSceneActive(background) && props.performance.showStats) performanceStats.value = stats;
}

function setQualityPreset(background: BackgroundId, preset: BackgroundQualityId): void {
  if (isSceneActive(background)) resolvedQualityPreset.value = preset;
}

watch(
  () => props.performance.showStats,
  () => {
    performanceStats.value = null;
  },
);

function scheduleNextBackgroundPrewarm(): void {
  if (cancelBackgroundPrewarm || prewarmingBackground) return;

  let background = pendingBackgrounds.shift();
  while (background && mountedBackgrounds.value.has(background)) background = pendingBackgrounds.shift();
  if (!background) return;
  const nextBackground = background;

  cancelBackgroundPrewarm = enqueueIdleTask(
    () => {
      cancelBackgroundPrewarm = undefined;
      prewarmingBackground = nextBackground;
      // A missing ready event must not block all remaining scenes. This is a one-shot wait, not a retry loop.
      prewarmTimeout = setTimeout(() => onBackgroundReady(nextBackground), PREWARM_READY_TIMEOUT_MS);
      mountBackground(nextBackground);
    },
    { priority: 10 },
  );
}

function onBackgroundReady(background: BackgroundId): void {
  if (prewarmingBackground !== background) return;

  if (prewarmTimeout !== undefined) clearTimeout(prewarmTimeout);
  prewarmTimeout = undefined;
  prewarmingBackground = undefined;
  scheduleNextBackgroundPrewarm();
}

watch(
  () => props.background,
  (background) => {
    performanceStats.value = null;
    resolvedQualityPreset.value = null;
    if (background === 'none') return;

    mountBackground(background);
  },
);

onMounted(() => {
  const activeIndex = props.background === 'none' ? -1 : BACKGROUND_IDS.indexOf(props.background);
  const prewarmOrder =
    activeIndex === -1
      ? BACKGROUND_IDS
      : [...BACKGROUND_IDS.slice(activeIndex + 1), ...BACKGROUND_IDS.slice(0, activeIndex)];

  pendingBackgrounds.push(...prewarmOrder);
  scheduleNextBackgroundPrewarm();
});
onBeforeUnmount(() => {
  cancelBackgroundPrewarm?.();
  if (prewarmTimeout !== undefined) clearTimeout(prewarmTimeout);
  pendingBackgrounds.length = 0;
});
</script>

<template>
  <WaveScene
    v-if="isSceneMounted('wave')"
    class="background-scene"
    :class="{ 'background-scene-active': isSceneActive('wave') }"
    :active="isSceneActive('wave')"
    :animations="animations"
    :setting-overrides="settingOverrides.wave"
    :performance="performance"
    @quality-preset="setQualityPreset('wave', $event)"
    @performance-stats="setPerformanceStats('wave', $event)"
    @ready="onBackgroundReady('wave')"
  />

  <TriangleScene
    v-if="isSceneMounted('triangles')"
    class="background-scene"
    :class="{ 'background-scene-active': isSceneActive('triangles') }"
    :active="isSceneActive('triangles')"
    :animations="animations"
    :setting-overrides="settingOverrides.triangles"
    :performance="performance"
    @quality-preset="setQualityPreset('triangles', $event)"
    @performance-stats="setPerformanceStats('triangles', $event)"
    @ready="onBackgroundReady('triangles')"
  />

  <ParticleScene
    v-if="isSceneMounted('particles')"
    class="background-scene"
    :class="{ 'background-scene-active': isSceneActive('particles') }"
    :active="isSceneActive('particles')"
    :animations="animations"
    :setting-overrides="settingOverrides.particles"
    :performance="performance"
    @quality-preset="setQualityPreset('particles', $event)"
    @performance-stats="setPerformanceStats('particles', $event)"
    @ready="onBackgroundReady('particles')"
  />

  <MeshScene
    v-if="isSceneMounted('mesh')"
    class="background-scene"
    :class="{ 'background-scene-active': isSceneActive('mesh') }"
    :active="isSceneActive('mesh')"
    :animations="animations"
    :setting-overrides="settingOverrides.mesh"
    :performance="performance"
    @quality-preset="setQualityPreset('mesh', $event)"
    @performance-stats="setPerformanceStats('mesh', $event)"
    @ready="onBackgroundReady('mesh')"
  />

  <Teleport to="body">
    <PerformanceStatsOverlay
      :enabled="background !== 'none' && performance.showStats"
      :stats="performanceStats"
    />
  </Teleport>
</template>

<style scoped>
.background-scene {
  transition:
    opacity 280ms cubic-bezier(0.22, 1, 0.36, 1),
    visibility 0s linear 280ms;
  will-change: opacity;
}

.background-scene-active {
  visibility: visible;
  transition-delay: 0s;
}

.background-scene:not(.background-scene-active) {
  visibility: hidden;
  opacity: 0;
}
</style>
