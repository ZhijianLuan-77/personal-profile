import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

export type Theme = 'light' | 'dark' | 'reading' | 'system';

interface ThemeStore {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
}

export function resolveTheme(theme: Theme): 'light' | 'dark' | 'reading' {
  if (theme === 'system') return typeof window !== 'undefined' && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  return theme === 'dark' || theme === 'reading' ? theme : 'light';
}

export function applyTheme(theme: Theme) {
  const effective = resolveTheme(theme);
  const root = document.documentElement;
  root.classList.remove('light', 'dark', 'reading');
  root.classList.add(effective);
  root.setAttribute('data-theme', effective);
  root.style.colorScheme = effective === 'dark' ? 'dark' : 'light';
}

export const useThemeStore = create<ThemeStore>()(persist((set, get) => ({
  theme: 'light',
  setTheme: theme => { set({ theme }); applyTheme(theme); },
  toggleTheme: () => {
    const theme = get().theme === 'dark' ? 'light' : 'dark';
    set({ theme });
    applyTheme(theme);
  },
}), {
  name: 'theme-storage',
  storage: createJSONStorage(() => typeof window !== 'undefined' ? localStorage : {
    getItem: () => null, setItem: () => {}, removeItem: () => {},
  }),
}));
