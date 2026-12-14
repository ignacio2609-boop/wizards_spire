import { mountSuspended } from '@nuxt/test-utils/runtime';
import { describe, expect, it } from 'vitest';
import GrimoirePage from '~/components/grimoire/GrimoirePage.vue';

describe('GrimoirePage', () => {
  it('has no back when nothing is written on it', async () => {
    const wrapper = await mountSuspended(GrimoirePage, {
      props: { side: 'right' },
      slots: { default: () => 'Floor' },
    });

    expect(wrapper.find('.grimoire-page__verso').exists()).toBe(false);
  });

  it('keeps its back out of reach of assistive technology', async () => {
    const wrapper = await mountSuspended(GrimoirePage, {
      props: { side: 'right' },
      slots: { default: () => 'Floor', verso: () => 'Tower' },
    });

    const verso = wrapper.find('.grimoire-page__verso');
    expect(verso.text()).toBe('Tower');
    expect(verso.attributes('aria-hidden')).toBe('true');
    expect(verso.attributes()).toHaveProperty('inert');
  });
});
