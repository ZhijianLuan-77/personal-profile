'use client';

import Image from 'next/image';
import ReactMarkdown from 'react-markdown';
import type { CardPageConfig } from '@/types/page';
import { withBasePath } from '@/lib/sitePath';

export default function CardPage({ config, embedded = false }: { config: CardPageConfig; embedded?: boolean }) {
  const Heading = embedded ? 'h2' : 'h1';
  return <div className={'records-section records-' + (config.layout || 'cards')}>
    <Heading className="section-heading">{config.title}</Heading>
    {config.description && <p className="section-description">{config.description}</p>}
    {config.layout === 'numbered' ? <ol className="honors-list">
      {config.items.map((item, index) => <li className="honor-item" key={index}>
        <span className="honor-number" aria-hidden="true">[{index + 1}]</span>
        <span className="honor-text">{item.link ? <a href={item.link} target="_blank" rel="noopener noreferrer">{item.title}</a> : item.title}{item.date && <span className="honor-date"> ({item.date})</span>}</span>
      </li>)}
    </ol> : <div className={'records-list' + (!config.items.length ? ' empty-section' : '')}>
      {config.items.map((item, index) => <div className="record-row" key={index}>
        {item.date && <div className="record-date">{item.date}</div>}
        <div className="record-main">
          {item.image && <Image src={withBasePath(item.image)} alt="" width={44} height={44} className="record-logo" />}
          <div><h3>{item.link ? <a href={item.link} target="_blank" rel="noopener noreferrer">{item.title}</a> : item.title}</h3>{item.subtitle && <p>{item.subtitle}</p>}</div>
        </div>
        {item.content && <div className="record-detail"><ReactMarkdown components={{ a: props => <a {...props} target="_blank" rel="noopener noreferrer" /> }}>{item.content}</ReactMarkdown></div>}
        {item.tags?.length ? <div className="record-tags">{item.tags.join(' · ')}</div> : null}
      </div>)}
    </div>}
  </div>;
}
