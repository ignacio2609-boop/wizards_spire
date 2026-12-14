<script setup lang="ts">
definePageMeta({ layout: 'grimoire' });

const turn = useTowerTurn();

onBeforeRouteUpdate((to, from) => {
  turn.value = towerTurn(from.path, to.path);
});

// Each floor is written on its own leaf, which is what turns. Always a transition, even with no turn,
// so the first turn doesn't remount the page
let enteringLeaf: HTMLElement | undefined;
const transition = computed(() => ({
  name: `grimoire-turn-${turn.value?.direction ?? 'none'}`,
  onBeforeEnter: (leaf: Element) => {
    enteringLeaf = leaf as HTMLElement;
  },
  // Focus on the leaf that left (on its stairs) is lost with it: it goes on to the new leaf
  onAfterLeave: () => {
    if (document.activeElement === document.body) enteringLeaf?.focus();
  },
}));
</script>

<template>
  <NuxtPage
    v-slot="{ Component }"
    :transition="transition"
  >
    <GrimoirePage
      side="right"
      tabindex="-1"
    >
      <div class="mx-auto flex max-w-xl flex-col gap-8">
        <component :is="Component" />
        <TowerStairs />
      </div>

      <template #verso>
        <TowerVerso />
      </template>
    </GrimoirePage>
  </NuxtPage>
</template>
