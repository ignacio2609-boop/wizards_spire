<script setup lang="ts">
const towerPageId = useId();
const bookmarkId = useId();

// Below lg the book closes to a single page, and the bookmark opens the tower page over it
const isTowerOpen = ref(false);
const isSpread = useMediaQuery('(width >= 64rem)');
const route = useRoute();

watch(
  () => route.path,
  () => {
    isTowerOpen.value = false;
  }
);
watch(isSpread, (spread) => {
  if (spread) isTowerOpen.value = false;
});

watch(isTowerOpen, async (open) => {
  await nextTick();
  const towerPage = document.getElementById(towerPageId);
  if (open) towerPage?.focus();
  else if (towerPage?.contains(document.activeElement))
    document.getElementById(bookmarkId)?.focus();
});

onKeyStroke('Escape', () => {
  isTowerOpen.value = false;
});
</script>

<template>
  <div class="grimoire">
    <!-- Roughens the outline of the paper sheets (grimoire.css) -->
    <svg
      class="absolute size-0"
      aria-hidden="true"
      focusable="false"
    >
      <filter id="grimoire-rough-edge">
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
    <header class="grimoire-cover">
      <GrimoireBookmark
        :id="bookmarkId"
        v-model:open="isTowerOpen"
        :controls="towerPageId"
      />
      <slot name="cover" />
    </header>

    <div class="grimoire-spread">
      <GrimoirePage
        :id="towerPageId"
        side="left"
        tabindex="-1"
        :class="{ 'is-open': isTowerOpen }"
      >
        <slot name="tower" />
      </GrimoirePage>
      <!-- Room for the right page: the page itself is a leaf that the creation page turns -->
      <div
        class="grimoire-recto"
        :inert="isTowerOpen"
      >
        <slot />
      </div>
    </div>
  </div>
</template>
