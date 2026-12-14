<script setup lang="ts">
defineProps<{ kind: 'tower' | 'floor' }>();
</script>

<template>
  <div
    class="creation-panel"
    :class="`creation-panel--${kind}`"
  >
    <div
      class="creation-panel__surface"
      aria-hidden="true"
    />
    <div class="creation-panel__content">
      <slot />
    </div>
    <!-- The other face of the panel, for the themes that turn it over when changing floors -->
    <div
      v-if="$slots.backface"
      class="creation-panel__backface"
      aria-hidden="true"
      inert
    >
      <div class="creation-panel__surface" />
      <div class="creation-panel__backface-content">
        <slot name="backface" />
      </div>
    </div>
  </div>
</template>
