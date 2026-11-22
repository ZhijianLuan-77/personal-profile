'use client';

import { useEffect, useState } from 'react';
import { ChevronUp } from 'lucide-react';
import { useLocaleStore } from '@/lib/stores/localeStore';

export default function BackToTop() {
  const [visible, setVisible] = useState(false);
  const zh = useLocaleStore(state => state.locale).startsWith('zh');
  useEffect(() => {
    const update = () => setVisible(window.scrollY > 350);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);
  return <button type="button" className="back-to-top" hidden={!visible} aria-label={zh ? '回到顶部' : 'Back to top'} onClick={() => window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })}><ChevronUp size={20} aria-hidden="true" /></button>;
}
