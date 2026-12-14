<script setup lang="ts">
import { TOWER_FLOORS } from '~/types/tower';
import { towerFloorPath } from '~/utils/tower';

definePageMeta({ redirect: towerFloorPath(TOWER_FLOORS[0]) });
</script>

<template>
  <div />
</template>
