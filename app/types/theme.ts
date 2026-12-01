// Must match the daisyUI theme names declared in app/assets/css/global.css
export const THEMES = { day: 'torre-dia', night: 'torre-noche' } as const;

export type Theme = (typeof THEMES)[keyof typeof THEMES];
