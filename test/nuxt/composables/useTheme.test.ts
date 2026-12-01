import { afterEach, describe, expect, it, vi } from 'vitest';
import { useTheme } from '~/composables/useTheme';

const systemPrefersDark = (matches: boolean) =>
  vi.spyOn(window, 'matchMedia').mockReturnValue({ matches } as MediaQueryList);

describe('useTheme', () => {
  afterEach(() => {
    useState('theme').value = null;
    document.cookie = 'theme=; max-age=0; path=/';
    vi.restoreAllMocks();
  });

  it('leaves the theme to the system until one is chosen', () => {
    expect(useTheme().chosen.value).toBeNull();
  });

  it.each([
    ['light', false, 'torre-noche'],
    ['dark', true, 'torre-dia'],
  ])('switches away from the system mode when it is %s', (_mode, dark, expected) => {
    systemPrefersDark(dark);
    const { chosen, toggle } = useTheme();

    toggle();

    expect(chosen.value).toBe(expected);
  });

  it('alternates between day and night', () => {
    systemPrefersDark(false);
    const { chosen, toggle } = useTheme();

    toggle();
    toggle();

    expect(chosen.value).toBe('torre-dia');
  });

  it('remembers the choice in a cookie', async () => {
    systemPrefersDark(false);

    useTheme().toggle();

    await vi.waitFor(() => expect(document.cookie).toContain('theme=torre-noche'));
  });
});
