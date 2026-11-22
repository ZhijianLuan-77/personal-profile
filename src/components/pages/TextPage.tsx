'use client';

import { Printer } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import type { TextPageConfig } from '@/types/page';
import { useLocaleStore } from '@/lib/stores/localeStore';

export default function TextPage({ config, content, embedded = false }: { config: TextPageConfig; content: string; embedded?: boolean }) {
  const zh = useLocaleStore(state => state.locale).startsWith('zh');
  const Heading = embedded ? 'h2' : 'h1';
  return <div className={'text-page' + (config.source === 'cv.md' ? ' cv-page' : '')}>
    <Heading className="section-heading">{config.title}</Heading>
    {config.source === 'cv.md' && <div className="page-actions"><button type="button" className="print-button" onClick={() => window.print()}><Printer size={16} aria-hidden="true" />{zh ? '打印 / 存为 PDF' : 'Print / Save PDF'}</button></div>}
    {config.description && <p className="section-description">{config.description}</p>}
    <div className="text-page-content"><ReactMarkdown components={{
      h1: ({ children }) => <h2>{children}</h2>,
      h2: ({ children }) => <h2>{children}</h2>,
      h3: ({ children }) => <h3>{children}</h3>,
      a: props => <a {...props} target="_blank" rel="noopener noreferrer" />,
    }}>{content}</ReactMarkdown></div>
  </div>;
}
