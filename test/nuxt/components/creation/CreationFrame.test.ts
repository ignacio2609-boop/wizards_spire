import { mountSuspended } from '@nuxt/test-utils/runtime';
import { describe, expect, it } from 'vitest';
import { nextTick } from 'vue';
import CreationFrame from '~/components/creation/CreationFrame.vue';

const mountFrame = () =>
  mountSuspended(CreationFrame, {
    slots: { tower: () => 'Tower', default: () => 'Floor' },
    attachTo: document.body,
  });

describe('CreationFrame', () => {
  it('starts with the tower panel closed', async () => {
    const wrapper = await mountFrame();

    expect(wrapper.find('.creation-tower-toggle').attributes('aria-expanded')).toBe('false');
    expect(wrapper.find('.creation-panel--tower').classes()).not.toContain('is-open');
    wrapper.unmount();
  });

  it('opens the tower panel from its toggle, over the floor', async () => {
    const wrapper = await mountFrame();

    await wrapper.find('.creation-tower-toggle').trigger('click');

    const towerPanel = wrapper.find('.creation-panel--tower');
    expect(wrapper.find('.creation-tower-toggle').attributes('aria-controls')).toBe(
      towerPanel.attributes('id')
    );
    expect(towerPanel.classes()).toContain('is-open');
    expect(wrapper.find('.creation-frame__stage').attributes()).toHaveProperty('inert');
    wrapper.unmount();
  });

  it('closes the tower panel with Escape', async () => {
    const wrapper = await mountFrame();
    await wrapper.find('.creation-tower-toggle').trigger('click');

    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    await nextTick();

    expect(wrapper.find('.creation-panel--tower').classes()).not.toContain('is-open');
    wrapper.unmount();
  });
});
