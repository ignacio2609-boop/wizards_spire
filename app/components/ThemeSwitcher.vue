<script setup lang="ts">
import { Moon, Sun } from '@lucide/vue';

const { toggle } = useTheme();
</script>

<template>
  <button
    type="button"
    class="btn btn-ghost btn-sm btn-square"
    :aria-label="$t('common.theme.toggle')"
    :title="$t('common.theme.toggle')"
    @click="toggle"
  >
    <!-- Icons switch in CSS: with no cookie the server can't know the system's mode -->
    <Sun class="size-4 dark:hidden" />
    <Moon class="hidden size-4 dark:block" />
  </button>
</template>
