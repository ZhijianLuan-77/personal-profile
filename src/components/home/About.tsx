'use client';

import ReactMarkdown from 'react-markdown';

export default function About({ content, title }: { content: string; title?: string }) {
  return <div className="about-intro">
    {title && <h2 className="sr-only">{title}</h2>}
    <div className="prose-content"><ReactMarkdown components={{
      p: ({ children }) => <p>{children}</p>,
      a: props => <a {...props} target="_blank" rel="noopener noreferrer" />,
      strong: ({ children }) => <strong>{children}</strong>,
    }}>{content}</ReactMarkdown></div>
  </div>;
}
