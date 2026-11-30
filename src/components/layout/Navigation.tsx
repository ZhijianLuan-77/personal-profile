'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import LanguageToggle from '@/components/ui/LanguageToggle';
import type { SiteConfig } from '@/lib/config';
import type { I18nRuntimeConfig } from '@/types/i18n';
import { useLocaleStore } from '@/lib/stores/localeStore';

interface NavigationProps {
  items: SiteConfig['navigation'];
  siteTitle: string;
  enableOnePageMode?: boolean;
  i18n: I18nRuntimeConfig;
  itemsByLocale?: Record<string, SiteConfig['navigation']>;
  siteTitleByLocale?: Record<string, string>;
}

export default function Navigation({ items, siteTitle, enableOnePageMode, i18n, itemsByLocale, siteTitleByLocale }: NavigationProps) {
  const pathname = usePathname();
  const locale = useLocaleStore(state => state.locale);
  const zh = locale.startsWith('zh');
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');
  const links = (itemsByLocale?.[locale] || items).filter(item => item.target !== 'about');
  const title = siteTitleByLocale?.[locale] || siteTitle;

  useEffect(() => {
    const update = () => {
      const sections = Array.from(document.querySelectorAll<HTMLElement>('.home-section'));
      const passed = sections.filter(section => section.getBoundingClientRect().top <= 150);
      setActive(passed[passed.length - 1]?.id || '');
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const close = (event: KeyboardEvent) => { if (event.key === 'Escape') setOpen(false); };
    document.addEventListener('keydown', close);
    return () => document.removeEventListener('keydown', close);
  }, [open]);

  function href(item: SiteConfig['navigation'][number]) {
    if (enableOnePageMode && item.type === 'page') return (pathname === '/' ? '#' : '/#') + item.target;
    return item.href;
  }

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link href="/" className="site-brand" onClick={() => setOpen(false)}>{title}</Link>
        <nav className="desktop-navigation" aria-label={zh ? '主导航' : 'Main navigation'}>
          {links.map(item => <Link key={item.target} href={href(item)} aria-current={active === item.target ? 'location' : undefined}>{item.title}</Link>)}
        </nav>
        <div className="header-controls">
          <LanguageToggle i18n={i18n} />
          <ThemeToggle />
          <button type="button" className="menu-toggle" aria-label={open ? (zh ? '关闭菜单' : 'Close menu') : (zh ? '打开菜单' : 'Open menu')} aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen(!open)}>
            {open ? <X size={21} aria-hidden="true" /> : <Menu size={21} aria-hidden="true" />}
          </button>
        </div>
      </div>
      <nav id="mobile-navigation" className="mobile-navigation" hidden={!open} aria-label={zh ? '手机导航' : 'Mobile navigation'}>
        {links.map(item => <Link key={item.target} href={href(item)} onClick={() => setOpen(false)}>{item.title}</Link>)}
      </nav>
    </header>
  );
}
