<script setup lang="ts">
const viewBox = `0 0 ${TOWER_DRAWING.width} ${TOWER_DRAWING.roof}`;
const cone = 'M16 88 C34 72 50 46 59 16 C70 46 86 72 104 88 C78 93 42 93 16 88 Z';
</script>

<template>
  <svg
    class="tower-piece"
    :viewBox="viewBox"
    aria-hidden="true"
    focusable="false"
  >
    <path
      class="tower-wash"
      d="M32 86 H88 V96 H32 Z"
    />
    <path
      class="tower-ink"
      d="M32 88 V96 M88 88 V96"
    />
    <path
      class="tower-roof"
      :d="cone"
    />
    <path
      class="tower-hatch"
      d="M28 78 q4 4 8 0 q4 4 8 0 q4 4 8 0 q4 4 8 0 q4 4 8 0 q4 4 8 0 q4 4 8 0 q4 4 8 0
         M44 60 q4 4 8 0 q4 4 8 0 q4 4 8 0 q4 4 8 0
         M52 42 q4 4 8 0 q4 4 8 0
         M82 68 l6 8 M76 56 l6 9 M70 44 l5 8 M65 32 l4 7"
    />
    <path
      class="tower-ink"
      :d="cone"
    />
    <path
      class="tower-ink"
      d="M14 88 C42 95 78 95 106 88"
    />
    <path
      class="tower-ink"
      d="M59 16 V2"
    />
    <path
      class="tower-pennant"
      d="M59 3 C66 1 72 6 81 4 C75 8 68 10 59 10 Z"
    />
  </svg>
</template>
