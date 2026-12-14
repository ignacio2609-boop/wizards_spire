import { TOWER_FLOORS } from '~/types/tower';
import { towerFloorAt } from '~/utils/tower';

export const useTowerFloors = () => {
  const route = useRoute();

  const current = computed(() => towerFloorAt(route.path));
  const index = computed(() => (current.value ? TOWER_FLOORS.indexOf(current.value) : -1));
  const previous = computed(() => (index.value > 0 ? TOWER_FLOORS[index.value - 1] : undefined));
  const next = computed(() => (index.value >= 0 ? TOWER_FLOORS[index.value + 1] : undefined));

  return { floors: TOWER_FLOORS, current, previous, next };
};
