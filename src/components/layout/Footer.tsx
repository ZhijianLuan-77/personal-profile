'use client';

import { useLocaleStore } from '@/lib/stores/localeStore';

interface FooterProps {
  lastUpdated?: string;
  lastUpdatedByLocale?: Record<string, string | undefined>;
  defaultLocale?: string;
  authorName: string;
}

export default function Footer({ lastUpdated, lastUpdatedByLocale, defaultLocale = 'zh', authorName }: FooterProps) {
  const locale = useLocaleStore(state => state.locale);
  const zh = locale.startsWith('zh');
  const date = lastUpdatedByLocale?.[locale] || lastUpdatedByLocale?.[defaultLocale] || lastUpdated;
  return <footer className="site-footer">
    <div className="footer-inner"><p>© 2026 {authorName}</p>{date && <p>{zh ? '最近更新：' : 'Updated: '}{date}</p>}</div>
  </footer>;
}
