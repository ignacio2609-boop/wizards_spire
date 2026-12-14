import type { TowerMove } from '~/types/tower';

// The last move between floors, shared by the floor panels and the tower on their other face
export const useTowerMove = () => useState<TowerMove | undefined>('tower-move', () => undefined);
