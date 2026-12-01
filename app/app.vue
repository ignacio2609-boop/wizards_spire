<script setup lang="ts">
const { chosen } = useTheme();

useHead({ htmlAttrs: { 'data-theme': computed(() => chosen.value ?? undefined) } });
</script>

<template>
  <div>
    <NuxtRouteAnnouncer />
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </div>
</template>
