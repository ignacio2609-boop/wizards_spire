<script setup lang="ts">
defineProps<{ side: 'left' | 'right' }>();
</script>

<template>
  <div
    class="grimoire-page"
    :class="`grimoire-page--${side}`"
  >
    <div
      class="grimoire-page__sheet"
      aria-hidden="true"
    />
    <div class="grimoire-page__content">
      <slot />
    </div>
  </div>
</template>
