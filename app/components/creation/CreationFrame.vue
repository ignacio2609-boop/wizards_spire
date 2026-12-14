<script setup lang="ts">
const towerPanelId = useId();
const towerToggleId = useId();

// Below lg there is room for the floor only, and the toggle opens the tower panel over it
const isTowerOpen = ref(false);
const isWide = useMediaQuery('(width >= 64rem)');
const route = useRoute();

watch(
  () => route.path,
  () => {
    isTowerOpen.value = false;
  }
);
watch(isWide, (wide) => {
  if (wide) isTowerOpen.value = false;
});

watch(isTowerOpen, async (open) => {
  await nextTick();
  const towerPanel = document.getElementById(towerPanelId);
  if (open) towerPanel?.focus();
  else if (towerPanel?.contains(document.activeElement))
    document.getElementById(towerToggleId)?.focus();
});

onKeyStroke('Escape', () => {
  isTowerOpen.value = false;
});
</script>

<template>
  <div class="creation-frame">
    <!-- Roughens the outline of the panel surfaces, for the themes that use it -->
    <svg
      class="absolute size-0"
      aria-hidden="true"
      focusable="false"
    >
      <filter id="creation-rough-edge">
        <feTurbulence
          type="fractalNoise"
          baseFrequency="0.04"
          numOctaves="4"
          seed="7"
        />
        <feDisplacementMap
          in="SourceGraphic"
          scale="8"
          xChannelSelector="R"
          yChannelSelector="G"
        />
      </filter>
    </svg>
    <header class="creation-frame__top">
      <CreationTowerToggle
        :id="towerToggleId"
        v-model:open="isTowerOpen"
        :controls="towerPanelId"
      />
      <slot name="top" />
    </header>

    <div class="creation-frame__body">
      <CreationPanel
        :id="towerPanelId"
        kind="tower"
        tabindex="-1"
        :class="{ 'is-open': isTowerOpen }"
      >
        <slot name="tower" />
      </CreationPanel>
      <!-- The stage for the floor: each floor brings its own panel (the creation page) -->
      <div
        class="creation-frame__stage"
        :inert="isTowerOpen"
      >
        <slot />
      </div>
    </div>
  </div>
</template>
