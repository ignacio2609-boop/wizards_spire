<script setup lang="ts">
const { floors, current } = useTowerFloors();

// Top floor first, as the tower is read from its roof down
const floorsTopDown = computed(() => [...floors].reverse());
</script>

<template>
  <nav :aria-label="$t('create.floors.label')">
    <ol class="flex flex-col gap-2">
      <li
        v-for="floor in floorsTopDown"
        :key="floor"
      >
        <NuxtLink
          :to="towerFloorPath(floor)"
          class="btn btn-ghost btn-sm w-full justify-start"
          :class="{ 'btn-active': floor === current }"
          :aria-current="floor === current ? 'page' : undefined"
        >
          {{ $t(`create.floors.${floor}`) }}
        </NuxtLink>
      </li>
    </ol>
  </nav>
</template>
