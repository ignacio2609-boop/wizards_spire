<script setup lang="ts">
import type { TowerFloor } from '~/types/tower';

// The floor shown as current; by default, the one of the route
const props = defineProps<{ lit?: TowerFloor }>();

const { floors, current } = useTowerFloors();
const litFloor = computed(() => props.lit ?? current.value);

// Top floor first, as the tower is read from its roof down
const storeysTopDown = computed(() => floors.map((floor, level) => ({ floor, level })).reverse());
const drawingStyle = { '--tower-aspect-ratio': towerAspectRatio(floors.length) };
</script>

<template>
  <nav
    class="tower"
    :aria-label="$t('create.floors.label')"
  >
    <div
      class="tower__drawing"
      :style="drawingStyle"
    >
      <TowerRoof />
      <ol>
        <li
          v-for="{ floor, level } in storeysTopDown"
          :key="floor"
        >
          <NuxtLink
            :to="towerFloorPath(floor)"
            class="tower-floor"
            :aria-current="floor === litFloor ? 'page' : undefined"
          >
            <TowerStorey
              :level="level"
              :lit="floor === litFloor"
            />
            <span class="tower-floor__label">{{ $t(`create.floors.${floor}`) }}</span>
          </NuxtLink>
        </li>
      </ol>
      <TowerBase />
    </div>
  </nav>
</template>
