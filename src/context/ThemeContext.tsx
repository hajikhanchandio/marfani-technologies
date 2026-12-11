import {createContext, useContext, useEffect, useState, type ReactNode} from 'react';

export type AccentThemeId =
  | 'violet-acid'
  | 'cobalt-ember'
  | 'ember-violet'
  | 'acid-cobalt'
  | 'champagne-graphite'
  | 'orange-indigo';

export interface AccentThemeConfig {
  id: AccentThemeId;
  name: string;
  bgInk: string;
  bgSurface: string;
  bgElevated: string;
  primary: string;
  secondary: string;
  tertiary: string;
  contrastText: string;
  primaryText: string;
  secondaryText: string;
  glowRgba: string;
  threeTransmissionHex: number;
  threeAttenuationHex: number;
  threeKeyLightHex: number;
  threeRimLightHex: number;
  threeFillLightHex: number;
}

export const ACCENT_THEMES: Record<AccentThemeId, AccentThemeConfig> = {
  'violet-acid': {
    id: 'violet-acid',
    name: 'Violet / Acid',
    bgInk: '#171526',
    bgSurface: '#1E1B33',
    bgElevated: '#262240',
    primary: '#7857FF',
    secondary: '#D8FF45',
    tertiary: '#B9A9FF',
    contrastText: '#171526',
    primaryText: '#F6F2E9',
    secondaryText: '#171526',
    glowRgba: 'rgba(120, 87, 255, 0.25)',
    threeTransmissionHex: 0xb9a9ff,
    threeAttenuationHex: 0x7857ff,
    threeKeyLightHex: 0xf6f2e9,
    threeRimLightHex: 0xd8ff45,
    threeFillLightHex: 0x315bff,
  },
  'cobalt-ember': {
    id: 'cobalt-ember',
    name: 'Cobalt / Ember',
    bgInk: '#131628',
    bgSurface: '#1A1E36',
    bgElevated: '#222745',
    primary: '#315BFF',
    secondary: '#FF7849',
    tertiary: '#B9A9FF',
    contrastText: '#F6F2E9',
    primaryText: '#F6F2E9',
    secondaryText: '#171526',
    glowRgba: 'rgba(49, 91, 255, 0.25)',
    threeTransmissionHex: 0xaec2ff,
    threeAttenuationHex: 0x315bff,
    threeKeyLightHex: 0xf6f2e9,
    threeRimLightHex: 0xff7849,
    threeFillLightHex: 0x7857ff,
  },
  'ember-violet': {
    id: 'ember-violet',
    name: 'Ember / Violet',
    bgInk: '#1B1526',
    bgSurface: '#241C33',
    bgElevated: '#2E2342',
    primary: '#FF7849',
    secondary: '#7857FF',
    tertiary: '#B9A9FF',
    contrastText: '#171526',
    primaryText: '#171526',
    secondaryText: '#F6F2E9',
    glowRgba: 'rgba(255, 120, 73, 0.23)',
    threeTransmissionHex: 0xffc6b0,
    threeAttenuationHex: 0xff7849,
    threeKeyLightHex: 0xf6f2e9,
    threeRimLightHex: 0x7857ff,
    threeFillLightHex: 0xd8ff45,
  },
  'acid-cobalt': {
    id: 'acid-cobalt',
    name: 'Acid / Cobalt',
    bgInk: '#151524',
    bgSurface: '#1D1D31',
    bgElevated: '#25253E',
    primary: '#D8FF45',
    secondary: '#315BFF',
    tertiary: '#B9A9FF',
    contrastText: '#171526',
    primaryText: '#171526',
    secondaryText: '#F6F2E9',
    glowRgba: 'rgba(216, 255, 69, 0.19)',
    threeTransmissionHex: 0xeaff9c,
    threeAttenuationHex: 0x315bff,
    threeKeyLightHex: 0xf6f2e9,
    threeRimLightHex: 0xd8ff45,
    threeFillLightHex: 0x7857ff,
  },
  'champagne-graphite': {
    id: 'champagne-graphite',
    name: 'Champagne / Graphite',
    bgInk: '#141418',
    bgSurface: '#1C1C22',
    bgElevated: '#25252D',
    primary: '#DFBD78',
    secondary: '#F6F2E9',
    tertiary: '#C4BBA8',
    contrastText: '#141418',
    primaryText: '#141418',
    secondaryText: '#141418',
    glowRgba: 'rgba(223, 189, 120, 0.2)',
    threeTransmissionHex: 0xf5e2b8,
    threeAttenuationHex: 0xc29b4d,
    threeKeyLightHex: 0xf6f2e9,
    threeRimLightHex: 0xdfbd78,
    threeFillLightHex: 0x8b867d,
  },
  'orange-indigo': {
    id: 'orange-indigo',
    name: 'Electric Orange / Deep Indigo',
    bgInk: '#121024',
    bgSurface: '#191632',
    bgElevated: '#221E44',
    primary: '#FF6B2C',
    secondary: '#B9A9FF',
    tertiary: '#D8FF45',
    contrastText: '#121024',
    primaryText: '#121024',
    secondaryText: '#121024',
    glowRgba: 'rgba(255, 107, 44, 0.23)',
    threeTransmissionHex: 0xffb894,
    threeAttenuationHex: 0xff6b2c,
    threeKeyLightHex: 0xf6f2e9,
    threeRimLightHex: 0xb9a9ff,
    threeFillLightHex: 0x315bff,
  },
};

const STORAGE_KEY = 'marfani_theme_v2';

interface ThemeContextValue {
  themeId: AccentThemeId;
  theme: AccentThemeConfig;
  setThemeId: (id: AccentThemeId) => void;
}

const ThemeContext = createContext<ThemeContextValue>({
  themeId: 'violet-acid',
  theme: ACCENT_THEMES['violet-acid'],
  setThemeId: () => {},
});

export function ThemeProvider({children}: {children: ReactNode}) {
  const [themeId, setThemeIdState] = useState<AccentThemeId>(() => {
    if (typeof window === 'undefined') return 'violet-acid';
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY) as AccentThemeId | null;
      if (saved && saved in ACCENT_THEMES) return saved;
    } catch {
      // Ignore storage access restrictions
    }
    return 'violet-acid';
  });

  const setThemeId = (id: AccentThemeId) => {
    setThemeIdState(id);
    if (typeof window === 'undefined') return;
    try {
      window.localStorage.setItem(STORAGE_KEY, id);
    } catch {
      // Ignore storage errors
    }
  };

  const theme = ACCENT_THEMES[themeId];

  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--bg-ink', theme.bgInk);
    root.style.setProperty('--bg-surface', theme.bgSurface);
    root.style.setProperty('--bg-elevated', theme.bgElevated);
    root.style.setProperty('--accent-primary', theme.primary);
    root.style.setProperty('--accent-secondary', theme.secondary);
    root.style.setProperty('--accent-tertiary', theme.tertiary);
    root.style.setProperty('--accent-contrast', theme.contrastText);
    root.style.setProperty('--accent-primary-text', theme.primaryText);
    root.style.setProperty('--accent-secondary-text', theme.secondaryText);
    root.style.setProperty('--accent-glow', theme.glowRgba);

    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', theme.bgInk);
    }
  }, [theme]);

  return (
    <ThemeContext.Provider value={{themeId, theme, setThemeId}}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useAccentTheme(): ThemeContextValue {
  return useContext(ThemeContext);
}
