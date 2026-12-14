import type { TowerTurn } from '~/types/tower';

// The last page turn between floors, shared by the page that turns and the tower on its back
export const useTowerTurn = () => useState<TowerTurn | undefined>('tower-turn', () => undefined);
