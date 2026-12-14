import { describe, expect, it } from 'vitest';
import { TOWER_FLOORS } from '~/types/tower.ts';
import { towerFloorAt, towerFloorPath } from '~/utils/tower.ts';

describe('TOWER_FLOORS', () => {
  it('keeps the summary as the top floor', () => {
    expect(TOWER_FLOORS.at(-1)).toBe('summary');
  });
});

describe('towerFloorPath', () => {
  it('places each floor under the create page', () => {
    expect(towerFloorPath('abilities')).toBe('/create/abilities');
  });
});

describe('towerFloorAt', () => {
  it('finds the floor of its path', () => {
    expect(towerFloorAt('/create/abilities')).toBe('abilities');
  });

  it('ignores a trailing slash', () => {
    expect(towerFloorAt('/create/concept/')).toBe('concept');
  });

  it.each(['/create', '/create/unknown', '/dice'])('finds no floor at %s', (path) => {
    expect(towerFloorAt(path)).toBeUndefined();
  });
});
