import { mountSuspended } from '@nuxt/test-utils/runtime';
import { describe, expect, it } from 'vitest';
import { nextTick } from 'vue';
import GrimoireBook from '~/components/grimoire/GrimoireBook.vue';

const mountBook = () =>
  mountSuspended(GrimoireBook, {
    slots: { tower: () => 'Tower', default: () => 'Floor' },
    attachTo: document.body,
  });

describe('GrimoireBook', () => {
  it('starts with the tower page closed', async () => {
    const wrapper = await mountBook();

    expect(wrapper.find('.grimoire-bookmark').attributes('aria-expanded')).toBe('false');
    expect(wrapper.find('.grimoire-page--left').classes()).not.toContain('is-open');
    wrapper.unmount();
  });

  it('opens the tower page from the bookmark, over the page being read', async () => {
    const wrapper = await mountBook();

    await wrapper.find('.grimoire-bookmark').trigger('click');

    const towerPage = wrapper.find('.grimoire-page--left');
    expect(wrapper.find('.grimoire-bookmark').attributes('aria-controls')).toBe(
      towerPage.attributes('id')
    );
    expect(towerPage.classes()).toContain('is-open');
    expect(wrapper.find('.grimoire-page--right').attributes()).toHaveProperty('inert');
    wrapper.unmount();
  });

  it('closes the tower page with Escape', async () => {
    const wrapper = await mountBook();
    await wrapper.find('.grimoire-bookmark').trigger('click');

    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    await nextTick();

    expect(wrapper.find('.grimoire-page--left').classes()).not.toContain('is-open');
    wrapper.unmount();
  });
});
