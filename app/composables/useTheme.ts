import { THEMES, type Theme } from '~/types/theme';

const COOKIE_NAME = 'theme';
const ONE_YEAR = 60 * 60 * 24 * 365;

const isTheme = (value: unknown): value is Theme => Object.values(THEMES).includes(value as Theme);

const systemTheme = (): Theme =>
  window.matchMedia('(prefers-color-scheme: dark)').matches ? THEMES.night : THEMES.day;

// A cookie rather than localStorage so the server renders the chosen theme with no flash.
// null means no choice yet: the system's light/dark preference applies.
export const useTheme = () => {
  const cookie = useCookie<string | undefined>(COOKIE_NAME, { maxAge: ONE_YEAR, sameSite: 'lax' });
  const chosen = useState<Theme | null>('theme', () =>
    isTheme(cookie.value) ? cookie.value : null
  );

  const toggle = () => {
    const next = (chosen.value ?? systemTheme()) === THEMES.night ? THEMES.day : THEMES.night;
    chosen.value = next;
    cookie.value = next;
  };

  return { chosen: readonly(chosen), toggle };
};
