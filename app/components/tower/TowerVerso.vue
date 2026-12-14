<script setup lang="ts">
// The tower drawn on the back of a turning leaf. It lands on the tower page, or lifts off it,
// so it shows the floor lit there at that moment: the other floor of the turn.
const { current } = useTowerFloors();
const turn = useTowerTurn();

const lit = computed(() => {
  if (!turn.value) return current.value;
  return current.value === turn.value.from ? turn.value.to : turn.value.from;
});
</script>

<template>
  <TowerNav :lit="lit" />
</template>
