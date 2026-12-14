// Bottom to top: each floor is a section of the character creation, and the summary is always the top one
export const TOWER_FLOORS = ['concept', 'abilities', 'summary'] as const;

export type TowerFloor = (typeof TOWER_FLOORS)[number];

// Going up a floor turns the page forward, like reading on; going down turns it back
export interface TowerTurn {
  from: TowerFloor;
  to: TowerFloor;
  direction: 'forward' | 'back';
}
