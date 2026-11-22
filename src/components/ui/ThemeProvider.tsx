'use client';

import { useEffect } from 'react';
import { useThemeStore, applyTheme } from '@/lib/stores/themeStore';

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const theme = useThemeStore(state => state.theme);
  useEffect(() => {
    const apply = () => applyTheme(theme);
    apply();
    if (theme !== 'system') return;
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    media.addEventListener('change', apply);
    return () => media.removeEventListener('change', apply);
  }, [theme]);
  return <>{children}</>;
}
