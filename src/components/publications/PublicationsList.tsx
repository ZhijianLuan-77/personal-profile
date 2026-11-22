'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import {
    BookOpenIcon,
    ClipboardDocumentIcon,
    DocumentTextIcon
} from '@heroicons/react/24/outline';
import { Publication } from '@/types/publication';
import { PublicationPageConfig } from '@/types/page';
import { cn } from '@/lib/utils';
import { useMessages } from '@/lib/i18n/useMessages';
import { useLocaleStore } from '@/lib/stores/localeStore';
import FormattedBibTeXText from './FormattedBibTeXText';

interface PublicationsListProps {
    config: PublicationPageConfig;
    publications: Publication[];
    embedded?: boolean;
}

export default function PublicationsList({ config, publications, embedded = false }: PublicationsListProps) {
    const messages = useMessages();
    const zh = useLocaleStore(state => state.locale).startsWith('zh');
    const Heading = embedded ? 'h2' : 'h1';
    const GroupHeading = embedded ? 'h3' : 'h2';
    const PaperHeading = embedded ? 'h4' : 'h3';
    const [copyFeedback, setCopyFeedback] = useState<{ id: string; text: string } | null>(null);
    async function copyCitation(publication: Publication) {
        try {
            await navigator.clipboard.writeText(publication.bibtex || '');
            setCopyFeedback({ id: publication.id, text: zh ? '引用已复制' : 'Citation copied' });
        } catch {
            setCopyFeedback({ id: publication.id, text: zh ? '复制失败，请选中文字复制。' : 'Copy failed. Please select the citation to copy.' });
        }
    }
    const [expandedBibtexId, setExpandedBibtexId] = useState<string | null>(null);
    const [expandedAbstractId, setExpandedAbstractId] = useState<string | null>(null);
    const publicationGroups = ['ABS4', 'ABS3'].map(name => ({
        name,
        publications: publications.filter(publication =>
            publication.tags.some(tag => tag.replace(/\s/g, '').toUpperCase() === name)
        ),
    }));

    return (
        <motion.div
            className="publications-shell"
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
        >
            <div className="publication-heading">
                <Heading className="section-heading">{config.title}</Heading>
                {config.description && (
                    <p className={`${embedded ? "text-base" : "text-lg"} text-neutral-600 dark:text-neutral-500 max-w-2xl`}>
                        {config.description}
                    </p>
                )}
            </div>

            <div className="publication-groups">
                {publicationGroups.map(group => (
                    <section key={group.name} className="publication-rank" aria-label={group.name}>
                        <GroupHeading className="publication-rank-title">{group.name}</GroupHeading>
                        <div className="publication-results">
                            {group.publications.map((pub, index) => (
                                <motion.div
                                    key={pub.id}
                                    initial={false}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.4, delay: 0.1 * index }}
                                    className="publication-card bg-white dark:bg-neutral-900 p-6 rounded-xl shadow-sm border border-neutral-200 dark:border-neutral-800 hover:shadow-md transition-all duration-200"
                                >
                                    <div className="flex flex-col md:flex-row gap-6">
                                        {pub.preview && (
                                            <div className="w-full md:w-48 flex-shrink-0">
                                                <div className="aspect-video md:aspect-[4/3] relative rounded-lg overflow-hidden bg-neutral-100 dark:bg-neutral-800">
                                                    <Image
                                                        src={`/papers/${pub.preview}`}
                                                        alt={pub.title}
                                                        fill
                                                        className="object-cover"
                                                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                                    />
                                                </div>
                                            </div>
                                        )}
                                        <div className="flex-grow">
                                            <PaperHeading className={`${embedded ? "text-lg" : "text-xl"} font-semibold text-primary mb-2 leading-tight`}>
                                                <FormattedBibTeXText nodes={pub.titleNodes} fallback={pub.title} />
                                            </PaperHeading>
                                            <p className={`${embedded ? "text-sm" : "text-base"} text-neutral-600 dark:text-neutral-400 mb-2`}>
                                                {pub.authors.map((author, idx) => (
                                                    <span key={idx}>
                                                        <span className={`${author.isHighlighted ? 'font-semibold text-accent' : ''} ${author.isCoAuthor ? `underline underline-offset-4 ${author.isHighlighted ? 'decoration-accent' : 'decoration-neutral-400'}` : ''}`}>
                                                            {author.name}
                                                        </span>
                                                        {author.isCorresponding && (
                                                            <sup className={`ml-0 ${author.isHighlighted ? 'text-accent' : 'text-neutral-600 dark:text-neutral-400'}`}>†</sup>
                                                        )}
                                                        {idx < pub.authors.length - 1 && ', '}
                                                    </span>
                                                ))}
                                            </p>
                                            <p className="text-sm font-medium text-neutral-800 dark:text-neutral-600 mb-3">
                                                {pub.journal || pub.conference} {pub.year}
                                            </p>

                                            {pub.description && (
                                                <p className="text-sm text-neutral-600 dark:text-neutral-500 mb-4 line-clamp-3">
                                                    {pub.description}
                                                </p>
                                            )}

                                            <div className="flex flex-wrap gap-2 mt-auto">
                                                {pub.doi && (
                                                    <a
                                                        href={`https://doi.org/${pub.doi}`}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="inline-flex items-center px-3 py-1 rounded-md text-xs font-medium bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 hover:bg-accent hover:text-white transition-colors"
                                                    >
                                                        DOI
                                                    </a>
                                                )}
                                                {pub.code && (
                                                    <a
                                                        href={pub.code}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="inline-flex items-center px-3 py-1 rounded-md text-xs font-medium bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 hover:bg-accent hover:text-white transition-colors"
                                                    >
                                                        {messages.publications.code}
                                                    </a>
                                                )}
                                                {pub.abstract && (
                                                    <button
                                                        onClick={() => setExpandedAbstractId(expandedAbstractId === pub.id ? null : pub.id)}
                                                        className={cn(
                                                            "inline-flex items-center px-3 py-1 rounded-md text-xs font-medium transition-colors",
                                                            expandedAbstractId === pub.id
                                                                ? "bg-accent text-white"
                                                                : "bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 hover:bg-accent hover:text-white"
                                                        )}
                                                    >
                                                        <DocumentTextIcon className="h-3 w-3 mr-1.5" />
                                                        {messages.publications.abstract}
                                                    </button>
                                                )}
                                                {pub.bibtex && (
                                                    <button
                                                        onClick={() => setExpandedBibtexId(expandedBibtexId === pub.id ? null : pub.id)}
                                                        className={cn(
                                                            "inline-flex items-center px-3 py-1 rounded-md text-xs font-medium transition-colors",
                                                            expandedBibtexId === pub.id
                                                                ? "bg-accent text-white"
                                                                : "bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 hover:bg-accent hover:text-white"
                                                        )}
                                                    >
                                                        <BookOpenIcon className="h-3 w-3 mr-1.5" />
                                                        {messages.publications.bibtex}
                                                    </button>
                                                )}
                                            </div>

                                            <AnimatePresence>
                                                {expandedAbstractId === pub.id && pub.abstract ? (
                                                    <motion.div
                                                        key="abstract"
                                                        initial={{ opacity: 0, height: 0 }}
                                                        animate={{ opacity: 1, height: 'auto' }}
                                                        exit={{ opacity: 0, height: 0 }}
                                                        className="overflow-hidden mt-4"
                                                    >
                                                        <div className="bg-neutral-50 dark:bg-neutral-800 rounded-lg p-4 border border-neutral-200 dark:border-neutral-700">
                                                            <p className="text-sm text-neutral-600 dark:text-neutral-500 leading-relaxed">
                                                                {pub.abstract}
                                                            </p>
                                                        </div>
                                                    </motion.div>
                                                ) : null}
                                                {expandedBibtexId === pub.id && pub.bibtex ? (
                                                    <motion.div
                                                        key="bibtex"
                                                        initial={{ opacity: 0, height: 0 }}
                                                        animate={{ opacity: 1, height: 'auto' }}
                                                        exit={{ opacity: 0, height: 0 }}
                                                        className="overflow-hidden mt-4"
                                                    >
                                                        <div className="relative bg-neutral-50 dark:bg-neutral-800 rounded-lg p-4 border border-neutral-200 dark:border-neutral-700">
                                                            <pre className="text-xs text-neutral-600 dark:text-neutral-500 overflow-x-auto whitespace-pre-wrap font-mono">
                                                                {pub.bibtex}
                                                            </pre>
                                                            <button
                                                                onClick={() => copyCitation(pub)}
                                                                aria-label={messages.common.copyToClipboard}
                                                                className="absolute top-2 right-2 p-1.5 rounded-md bg-white dark:bg-neutral-700 text-neutral-500 hover:text-accent shadow-sm border border-neutral-200 dark:border-neutral-600 transition-colors"
                                                                title={messages.common.copyToClipboard}
                                                            >
                                                                <ClipboardDocumentIcon className="h-4 w-4" />
                                                            </button>
                                                            {copyFeedback?.id === pub.id && <span role="status" className="publication-copy-status">{copyFeedback.text}</span>}
                                                        </div>
                                                    </motion.div>
                                                ) : null}
                                            </AnimatePresence>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </section>
                ))}
            </div>
        </motion.div>
    );
}
