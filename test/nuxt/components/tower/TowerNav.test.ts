import { mountSuspended } from '@nuxt/test-utils/runtime';
import { describe, expect, it } from 'vitest';
import TowerNav from '~/components/tower/TowerNav.vue';

describe('TowerNav', () => {
  it('lists the floors from the top of the tower down', async () => {
    const wrapper = await mountSuspended(TowerNav, { route: '/create/concept' });

    const floors = wrapper.findAll('a').map((link) => link.attributes('href'));
    expect(floors).toEqual(['/create/summary', '/create/abilities', '/create/concept']);
  });

  it('marks the current floor', async () => {
    const wrapper = await mountSuspended(TowerNav, { route: '/create/abilities' });

    const current = wrapper.find('a[aria-current="page"]');
    expect(current.attributes('href')).toBe('/create/abilities');
  });
});
