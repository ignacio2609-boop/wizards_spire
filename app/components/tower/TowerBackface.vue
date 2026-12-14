<script setup lang="ts">
// The tower on the other face of a floor panel. Where that face lands on the tower panel, or
// lifts off it, it shows the floor lit there at that moment: the other floor of the move.
const { current } = useTowerFloors();
const move = useTowerMove();

const lit = computed(() => {
  if (!move.value) return current.value;
  return current.value === move.value.from ? move.value.to : move.value.from;
});
</script>

<template>
  <TowerNav :lit="lit" />
</template>
