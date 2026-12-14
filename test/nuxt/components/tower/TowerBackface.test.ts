import { mountSuspended } from '@nuxt/test-utils/runtime';
import { afterEach, describe, expect, it } from 'vitest';
import TowerBackface from '~/components/tower/TowerBackface.vue';

const litFloorOf = async (route: string) => {
  const wrapper = await mountSuspended(TowerBackface, { route });
  const lit = wrapper.findAll('a').filter((link) => link.find('.is-lit').exists());
  return lit.map((link) => link.attributes('href'));
};

describe('TowerBackface', () => {
  afterEach(() => {
    useTowerMove().value = undefined;
  });

  it('lights the floor being reached on the panel that leaves', async () => {
    useTowerMove().value = { from: 'concept', to: 'abilities', direction: 'up' };

    expect(await litFloorOf('/create/concept')).toEqual(['/create/abilities']);
  });

  it('lights the floor being left on the panel that arrives', async () => {
    useTowerMove().value = { from: 'summary', to: 'abilities', direction: 'down' };

    expect(await litFloorOf('/create/abilities')).toEqual(['/create/summary']);
  });

  it('lights its own floor when nobody has moved', async () => {
    expect(await litFloorOf('/create/concept')).toEqual(['/create/concept']);
  });
});
