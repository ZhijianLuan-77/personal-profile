'use client';

import { ChevronDown } from 'lucide-react';
import { useLocaleStore } from '@/lib/stores/localeStore';
import type { I18nRuntimeConfig } from '@/types/i18n';

export default function LanguageToggle({ i18n }: { i18n: I18nRuntimeConfig }) {
  const { locale, setLocale } = useLocaleStore();
  if (!i18n.enabled || !i18n.switcher || i18n.locales.length < 2) return null;
  return (
    <div className="language-select">
      <select aria-label={locale.startsWith('zh') ? '语言' : 'Language'} value={i18n.locales.includes(locale) ? locale : i18n.defaultLocale} onChange={event => setLocale(event.target.value)}>
        {i18n.locales.map(value => <option key={value} value={value}>{value === 'en' ? 'EN' : (i18n.labels[value] || value)}</option>)}
      </select>
      <ChevronDown size={12} aria-hidden="true" />
    </div>
  );
}
