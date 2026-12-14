<script setup lang="ts">
const { next } = useTowerFloors();
</script>

<template>
  <NuxtLink
    v-if="next"
    :to="towerFloorPath(next)"
    class="btn btn-primary self-end"
  >
    {{ $t('create.floors.goTo', { floor: $t(`create.floors.${next}`) }) }}
  </NuxtLink>
</template>
