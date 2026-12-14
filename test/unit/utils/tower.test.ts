import { describe, expect, it } from 'vitest';
import { TOWER_FLOORS } from '~/types/tower.ts';
import {
  TOWER_DRAWING,
  towerAspectRatio,
  towerFloorAt,
  towerFloorPath,
  towerTurn,
} from '~/utils/tower.ts';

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

describe('towerAspectRatio', () => {
  it('stacks the roof, the storeys and the base', () => {
    const { width, roof, storey, base } = TOWER_DRAWING;

    expect(towerAspectRatio(3)).toBeCloseTo(width / (roof + 3 * storey + base));
  });

  it('grows a storey taller with each floor', () => {
    const heightOf = (floorCount: number) => TOWER_DRAWING.width / towerAspectRatio(floorCount);

    expect(heightOf(4) - heightOf(3)).toBeCloseTo(TOWER_DRAWING.storey);
  });
});

describe('towerTurn', () => {
  it('turns the page forward when going up', () => {
    expect(towerTurn('/create/concept', '/create/summary')).toEqual({
      from: 'concept',
      to: 'summary',
      direction: 'forward',
    });
  });

  it('turns the page back when going down', () => {
    expect(towerTurn('/create/summary', '/create/abilities')?.direction).toBe('back');
  });

  it.each([
    ['/create/concept', '/create/concept/'],
    ['/', '/create/concept'],
    ['/create/summary', '/dice'],
  ])('turns no page from %s to %s', (from, to) => {
    expect(towerTurn(from, to)).toBeUndefined();
  });
});
