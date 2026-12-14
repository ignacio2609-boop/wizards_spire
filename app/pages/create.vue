<script setup lang="ts">
definePageMeta({ layout: 'creation' });

const move = useTowerMove();

onBeforeRouteUpdate((to, from) => {
  move.value = towerMove(from.path, to.path);
});

// Each floor brings its own panel, which is what the themes animate (floor-up-*, floor-down-*).
// Always a transition, even with no move, so the first move doesn't remount the page.
let enteringPanel: HTMLElement | undefined;
const transition = computed(() => ({
  name: `floor-${move.value?.direction ?? 'none'}`,
  onBeforeEnter: (panel: Element) => {
    enteringPanel = panel as HTMLElement;
  },
  // Focus on the panel that left (on its stairs) is lost with it: it goes on to the new panel
  onAfterLeave: () => {
    if (document.activeElement === document.body) enteringPanel?.focus();
  },
}));
</script>

<template>
  <NuxtPage
    v-slot="{ Component }"
    :transition="transition"
  >
    <CreationPanel
      kind="floor"
      tabindex="-1"
    >
      <div class="mx-auto flex max-w-xl flex-col gap-8">
        <component :is="Component" />
        <TowerStairs />
      </div>

      <template #backface>
        <TowerBackface />
      </template>
    </CreationPanel>
  </NuxtPage>
</template>
