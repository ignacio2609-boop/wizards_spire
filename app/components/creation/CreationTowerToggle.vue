<script setup lang="ts">
defineProps<{ controls: string }>();

const open = defineModel<boolean>('open', { required: true });
</script>

<template>
  <button
    type="button"
    class="creation-tower-toggle"
    :aria-expanded="open"
    :aria-controls="controls"
    :aria-label="$t('create.floors.label')"
    :title="$t('create.floors.label')"
    @click="open = !open"
  />
</template>
