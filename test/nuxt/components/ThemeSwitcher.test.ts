import { mountSuspended } from '@nuxt/test-utils/runtime';
import { afterEach, describe, expect, it, vi } from 'vitest';
import ThemeSwitcher from '~/components/ThemeSwitcher.vue';
import { useTheme } from '~/composables/useTheme';

describe('ThemeSwitcher', () => {
  afterEach(() => {
    useState('theme').value = null;
    document.cookie = 'theme=; max-age=0; path=/';
    vi.restoreAllMocks();
  });

  it('describes what it does', async () => {
    const wrapper = await mountSuspended(ThemeSwitcher);

    expect(wrapper.find('button').attributes('aria-label')).toBe('Switch between day and night');
  });

  it('switches the theme when clicked', async () => {
    vi.spyOn(window, 'matchMedia').mockReturnValue({ matches: false } as MediaQueryList);
    const wrapper = await mountSuspended(ThemeSwitcher);

    await wrapper.find('button').trigger('click');

    expect(useTheme().chosen.value).toBe('torre-noche');
  });
});
