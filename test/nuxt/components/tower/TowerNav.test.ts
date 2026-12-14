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

  it('lights the window of the current floor only', async () => {
    const wrapper = await mountSuspended(TowerNav, { route: '/create/abilities' });

    const lit = wrapper.findAll('a').filter((link) => link.find('.is-lit').exists());
    expect(lit.map((link) => link.attributes('href'))).toEqual(['/create/abilities']);
  });

  it('lights the floor it is given instead of the current one', async () => {
    const wrapper = await mountSuspended(TowerNav, {
      route: '/create/abilities',
      props: { lit: 'summary' },
    });

    const lit = wrapper.findAll('a').filter((link) => link.find('.is-lit').exists());
    expect(lit.map((link) => link.attributes('href'))).toEqual(['/create/summary']);
  });

  it('keeps the drawing out of the accessibility tree', async () => {
    const wrapper = await mountSuspended(TowerNav, { route: '/create/concept' });

    const drawings = wrapper.findAll('svg');
    expect(drawings.length).toBeGreaterThan(0);
    expect(drawings.every((svg) => svg.attributes('aria-hidden') === 'true')).toBe(true);
  });
});
