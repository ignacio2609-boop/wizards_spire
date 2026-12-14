import { mountSuspended } from '@nuxt/test-utils/runtime';
import { describe, expect, it } from 'vitest';
import CreationPanel from '~/components/creation/CreationPanel.vue';

describe('CreationPanel', () => {
  it('has no other face when nothing goes on it', async () => {
    const wrapper = await mountSuspended(CreationPanel, {
      props: { kind: 'floor' },
      slots: { default: () => 'Floor' },
    });

    expect(wrapper.find('.creation-panel__backface').exists()).toBe(false);
  });

  it('keeps its other face out of reach of assistive technology', async () => {
    const wrapper = await mountSuspended(CreationPanel, {
      props: { kind: 'floor' },
      slots: { default: () => 'Floor', backface: () => 'Tower' },
    });

    const backface = wrapper.find('.creation-panel__backface');
    expect(backface.text()).toBe('Tower');
    expect(backface.attributes('aria-hidden')).toBe('true');
    expect(backface.attributes()).toHaveProperty('inert');
  });
});
