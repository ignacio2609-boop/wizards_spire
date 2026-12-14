<script setup lang="ts">
definePageMeta({ layout: 'grimoire' });

const { next } = useTowerFloors();
</script>

<template>
  <div class="mx-auto flex max-w-xl flex-col gap-8">
    <NuxtPage />

    <NuxtLink
      v-if="next"
      :to="towerFloorPath(next)"
      class="btn btn-primary self-end"
    >
      {{ $t('create.floors.goTo', { floor: $t(`create.floors.${next}`) }) }}
    </NuxtLink>
  </div>
</template>
