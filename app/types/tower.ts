// Bottom to top: each floor is a section of the character creation, and the summary is always the top one
export const TOWER_FLOORS = ['concept', 'abilities', 'summary'] as const;

export type TowerFloor = (typeof TOWER_FLOORS)[number];

// A move between two floors: each theme animates going up and going down its own way
export interface TowerMove {
  from: TowerFloor;
  to: TowerFloor;
  direction: 'up' | 'down';
}
