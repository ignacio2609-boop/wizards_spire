import { mountSuspended } from '@nuxt/test-utils/runtime';
import { afterEach, describe, expect, it } from 'vitest';
import TowerVerso from '~/components/tower/TowerVerso.vue';

const litFloorOf = async (route: string) => {
  const wrapper = await mountSuspended(TowerVerso, { route });
  const lit = wrapper.findAll('a').filter((link) => link.find('.is-lit').exists());
  return lit.map((link) => link.attributes('href'));
};

describe('TowerVerso', () => {
  afterEach(() => {
    useTowerTurn().value = undefined;
  });

  it('lights the floor being reached on the leaf that turns over', async () => {
    useTowerTurn().value = { from: 'concept', to: 'abilities', direction: 'forward' };

    expect(await litFloorOf('/create/concept')).toEqual(['/create/abilities']);
  });

  it('lights the floor being left on the leaf that comes back', async () => {
    useTowerTurn().value = { from: 'summary', to: 'abilities', direction: 'back' };

    expect(await litFloorOf('/create/abilities')).toEqual(['/create/summary']);
  });

  it('lights its own floor when no page has turned', async () => {
    expect(await litFloorOf('/create/concept')).toEqual(['/create/concept']);
  });
});
