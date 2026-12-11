import { Fragment } from 'react';
import { LEGAL_EFFECTIVE_DATE, formatEffectiveDate, privacyPolicy, termsOfUse, type LegalBlock, type LegalPage } from '../../data/legal';
import { ShellV2 } from '../components/ShellV2';
import { Rich, type Crumb } from '../components/ui';
import { PageHead } from './PlanVisitV2';
import l from './legal.module.css';

/** Home › Privacy Policy, Home › Terms of Use: the legal pages sit at the top level, like the sitemap. */
export const legalCrumbs = (page: LegalPage): Crumb[] => [
  { label: 'Home', href: '/' },
  { label: page.title, href: page.path },
];

/** A paragraph's text: an opening **bold lead-in**, then words with [links](target). */
function Text({ text }: { text: string }) {
  const lead = text.match(/^\*\*(.+?)\*\*\s*/);
  if (!lead) return <Rich text={text} />;
  return (
    <>
      <strong>{lead[1]}</strong> <Rich text={text.slice(lead[0].length)} />
    </>
  );
}

function Blocks({ blocks }: { blocks: LegalBlock[] }) {
  return (
    <>
      {blocks.map((block, i) =>
        typeof block === 'string' ? (
          <p key={i}>
            <Text text={block} />
          </p>
        ) : (
          <ul key={i}>
            {block.list.map((item) => (
              <li key={item}>
                <Text text={item} />
              </li>
            ))}
          </ul>
        ),
      )}
    </>
  );
}

/** The effective date, shared by both pages. Until it is set, a marked placeholder (the production build refuses to run). */
export function EffectiveDate({ date = LEGAL_EFFECTIVE_DATE }: { date?: string | null }) {
  return (
    <span className={l.effective}>
      Effective date:{' '}
      {date ? (
        <time dateTime={date}>{formatEffectiveDate(date)}</time>
      ) : (
        <span className={l.pending} data-placeholder="">
          set on the day this page goes live
        </span>
      )}
    </span>
  );
}

/** A plain text page: the Privacy Policy or the Terms of Use. */
export function LegalPageV2({ page, effectiveDate }: { page: LegalPage; effectiveDate?: string | null }) {
  return (
    <ShellV2 currentPath={page.path}>
      <PageHead crumbs={legalCrumbs(page)} title={page.heading} lead={<EffectiveDate date={effectiveDate} />} />
      <article className={`container ${l.body}`}>
        <div className={l.text}>
          <Blocks blocks={page.intro} />
          {page.sections.map((section) => (
            <Fragment key={section.id}>
              <h2 id={section.id}>{section.heading}</h2>
              <Blocks blocks={section.blocks} />
            </Fragment>
          ))}
        </div>
      </article>
    </ShellV2>
  );
}

export const PrivacyV2 = ({ effectiveDate }: { effectiveDate?: string | null }) => <LegalPageV2 page={privacyPolicy} effectiveDate={effectiveDate} />;
export const TermsV2 = ({ effectiveDate }: { effectiveDate?: string | null }) => <LegalPageV2 page={termsOfUse} effectiveDate={effectiveDate} />;
