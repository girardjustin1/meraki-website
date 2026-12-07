import type { ReactNode } from 'react';
import { Accordion } from '../components/Accordion/Accordion';
import { Button } from '../components/Button/Button';
import { CTABand } from '../components/CTABand/CTABand';
import { Notice } from '../components/Notice/Notice';
import { PageShell } from '../components/PageShell/PageShell';
import { SectionHeading } from '../components/SectionHeading/SectionHeading';
import { ServiceCard } from '../components/ServiceCard/ServiceCard';
import { availabilityLabel, type Service } from '../data/services';
import t from '../templates/templates.module.css';
import { ArticleHeader } from './ArticleHeader/ArticleHeader';
import { Prose } from './Prose/Prose';
import type { ArticleSummary } from './types';

export interface ArticlePageProps {
  article: ArticleSummary;
  /** Rendered Markdown/MDX body. */
  children: ReactNode;
  relatedServices?: Service[];
  faq?: { question: string; answer: string }[];
}

export function ArticlePage({ article, children, relatedServices = [], faq = [] }: ArticlePageProps) {
  return (
    <PageShell currentPath="/journal/">
      <article>
        <ArticleHeader article={article} />
        <div className={`container ${t.section}`}>
          {article.draft && (
            <div style={{ maxWidth: 'var(--container-prose)', marginBottom: 'var(--space-6)' }}>
              <Notice tone="concept" title="Draft">
                This guide needs review by Meraki before publishing. Prices are from the October 28, 2026 menu.
              </Notice>
            </div>
          )}
          <Prose>{children}</Prose>
        </div>
        {faq.length > 0 && (
          <section className={`container ${t.section}`} aria-labelledby="article-faq">
            <div style={{ maxWidth: 'var(--container-prose)' }}>
              <SectionHeading id="article-faq" title="Quick *answers.*" />
              <Accordion items={faq} />
            </div>
          </section>
        )}
      </article>
      {relatedServices.length > 0 && (
        <section className={`${t.section} ${t.tint}`} aria-labelledby="article-services">
          <div className="container">
            <SectionHeading id="article-services" eyebrow="Book it" title="Services in *this guide.*" />
            <div className={t.grid3}>
              {relatedServices.map((s) => (
                <ServiceCard key={s.slug} service={s} availability={availabilityLabel(s.family)} />
              ))}
            </div>
          </div>
        </section>
      )}
      <CTABand title="More *guides.*" actions={<Button href="/journal/">Back to the journal</Button>} />
    </PageShell>
  );
}
