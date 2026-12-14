import { TOWER_FLOORS, type TowerFloor, type TowerTurn } from '~/types/tower';

export function towerFloorPath(floor: TowerFloor): string {
  return `/create/${floor}`;
}

export function towerFloorAt(path: string): TowerFloor | undefined {
  const normalized = path.replace(/\/+$/, '');
  return TOWER_FLOORS.find((floor) => towerFloorPath(floor) === normalized);
}

export function towerTurn(fromPath: string, toPath: string): TowerTurn | undefined {
  const from = towerFloorAt(fromPath);
  const to = towerFloorAt(toPath);
  if (!from || !to || from === to) return undefined;

  const direction = TOWER_FLOORS.indexOf(to) > TOWER_FLOORS.indexOf(from) ? 'forward' : 'back';
  return { from, to, direction };
}

// Size of the pieces of the tower drawing, in the units of their viewBox
export const TOWER_DRAWING = { width: 120, roof: 96, storey: 80, base: 44 } as const;

// Width to height of the whole drawing, which grows a storey per floor
export function towerAspectRatio(floorCount: number): number {
  const { width, roof, storey, base } = TOWER_DRAWING;
  return width / (roof + floorCount * storey + base);
}
