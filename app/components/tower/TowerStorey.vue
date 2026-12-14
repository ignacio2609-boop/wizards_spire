<script setup lang="ts">
const props = defineProps<{
  // 0 is the ground floor; odd levels mirror the stonework, so storeys don't look stamped
  level: number;
  lit: boolean;
}>();

const viewBox = `0 0 ${TOWER_DRAWING.width} ${TOWER_DRAWING.storey}`;
const glowId = useId();
const windowPath = 'M52 46 V27 A8 8 0 0 1 68 27 V46 Z';
const stoneworkTransform = computed(() =>
  props.level % 2 ? `matrix(-1 0 0 1 ${TOWER_DRAWING.width} 0)` : undefined
);
</script>

<template>
  <svg
    class="tower-piece tower-storey"
    :class="{ 'is-lit': lit }"
    :viewBox="viewBox"
    aria-hidden="true"
    focusable="false"
  >
    <defs>
      <radialGradient :id="glowId">
        <stop
          class="tower-glow-stop"
          offset="0"
        />
        <stop
          class="tower-glow-stop tower-glow-stop--fade"
          offset="1"
        />
      </radialGradient>
    </defs>
    <path
      class="tower-wash"
      d="M32 0 C31 26 33 54 32 80 H88 C89 54 87 26 88 0 Z"
    />
    <path
      class="tower-ink"
      d="M32 0 C31 26 33 54 32 80 M88 0 C87 26 89 54 88 80"
    />
    <path
      class="tower-hatch"
      :transform="stoneworkTransform"
      d="M35 6 h8 M38 12 h5 M36 40 h7 M76 30 h8 M73 36 h6 M78 8 h6"
    />
    <ellipse
      class="tower-glow"
      cx="60"
      cy="32"
      rx="30"
      ry="26"
      :fill="`url(#${glowId})`"
    />
    <path
      class="tower-window"
      :d="windowPath"
    />
    <path
      class="tower-hatch"
      d="M60 19 V46 M52 35 H68"
    />
    <path
      class="tower-ink"
      :d="windowPath"
    />
    <path
      class="tower-ink"
      d="M49 47 H71"
    />
    <path
      class="tower-band"
      d="M29 72 H91 V78 H29 Z"
    />
  </svg>
</template>
