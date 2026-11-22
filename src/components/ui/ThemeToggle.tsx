'use client';

import { BookOpen, Moon, Sun } from 'lucide-react';
import { useThemeStore, type Theme } from '@/lib/stores/themeStore';
import { useLocaleStore } from '@/lib/stores/localeStore';

export function ThemeToggle() {
  const { theme, setTheme } = useThemeStore();
  const zh = useLocaleStore(state => state.locale).startsWith('zh');
  const options = [
    { value: 'light' as Theme, label: zh ? '浅色' : 'Light', icon: Sun },
    { value: 'dark' as Theme, label: zh ? '深色' : 'Dark', icon: Moon },
    { value: 'reading' as Theme, label: zh ? '护眼' : 'Read', icon: BookOpen },
  ];
  return <div className="theme-options" role="group" aria-label={zh ? '外观' : 'Appearance'}>
    {options.map(option => <button key={option.value} type="button" onClick={() => setTheme(option.value)} aria-label={option.label} aria-pressed={theme === option.value}>
      <option.icon className="theme-icon" size={15} aria-hidden="true" /><span>{option.label}</span>
    </button>)}
  </div>;
}
