<script setup lang="ts">
const { floors, next } = useTowerFloors();
</script>

<template>
  <div class="bg-base-100 flex min-h-screen flex-col items-center gap-8 px-6 py-16">
    <nav :aria-label="$t('create.floors.label')">
      <ol class="flex flex-wrap justify-center gap-2">
        <li
          v-for="floor in floors"
          :key="floor"
        >
          <NuxtLink
            :to="towerFloorPath(floor)"
            class="btn btn-ghost btn-sm"
            exact-active-class="btn-active"
          >
            {{ $t(`create.floors.${floor}`) }}
          </NuxtLink>
        </li>
      </ol>
    </nav>

    <div class="w-full max-w-md">
      <NuxtPage />
    </div>

    <NuxtLink
      v-if="next"
      :to="towerFloorPath(next)"
      class="btn btn-primary"
    >
      {{ $t('create.floors.goTo', { floor: $t(`create.floors.${next}`) }) }}
    </NuxtLink>
  </div>
</template>
