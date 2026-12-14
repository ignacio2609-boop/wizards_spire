<script setup lang="ts">
const viewBox = `0 0 ${TOWER_DRAWING.width} ${TOWER_DRAWING.base}`;
const door = 'M51 31 V17 A9 9 0 0 1 69 17 V31 Z';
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
      d="M32 0 L28 31 H92 L88 0 Z"
    />
    <path
      class="tower-ink"
      d="M32 0 L28 31 M88 0 L92 31"
    />
    <path
      class="tower-hatch"
      d="M34 6 h7 M80 12 h6 M33 20 h6 M83 24 h5"
    />
    <path
      class="tower-door"
      :d="door"
    />
    <path
      class="tower-hatch"
      d="M57 10 V31 M63 10 V31"
    />
    <path
      class="tower-ink"
      :d="door"
    />
    <circle
      class="tower-ink"
      cx="66"
      cy="22"
      r="1"
    />
    <path
      class="tower-band"
      d="M25 31 H95 V36 H25 Z"
    />
    <path
      class="tower-ink"
      d="M0 38 C20 35 40 39 60 37 C80 35 100 39 120 37"
    />
    <path
      class="tower-hatch"
      d="M10 37 l2 -5 l1 5 M15 37 l1 -4 M104 37 l-1 -5 l3 5 M99 37 l1 -3
         M6 42 h10 M24 41 h8 M84 42 h12 M101 41 h7"
    />
  </svg>
</template>
