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
    <!-- The back of the leaf, only seen while it turns -->
    <div
      v-if="$slots.verso"
      class="grimoire-page__verso"
      aria-hidden="true"
      inert
    >
      <div class="grimoire-page__sheet" />
      <div class="grimoire-page__verso-content">
        <slot name="verso" />
      </div>
    </div>
  </div>
</template>
