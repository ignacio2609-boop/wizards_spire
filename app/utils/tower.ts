import { TOWER_FLOORS, type TowerFloor } from '~/types/tower';

export function towerFloorPath(floor: TowerFloor): string {
  return `/create/${floor}`;
}

export function towerFloorAt(path: string): TowerFloor | undefined {
  const normalized = path.replace(/\/+$/, '');
  return TOWER_FLOORS.find((floor) => towerFloorPath(floor) === normalized);
}
