import type { Faq } from '../components/sections';
import { ShellV2 } from '../components/ShellV2';
import { BookButton, Pill, Rich, TextLink, type Crumb } from '../components/ui';
import { faqCategories } from '../data/faqs';
import { ChipNav, PageHead, planVisitCrumbs } from './PlanVisitV2';
import c from './company.module.css';

/** Pill-row accordion on native <details>, as in FaqSection but without its own heading. */
export function FaqList({ items, openFirst }: { items: Faq[]; openFirst?: boolean }) {
  return (
    <div className={c.faqList}>
      {items.map((item, i) => (
        <details key={item.question} className={c.faqItem} open={openFirst && i === 0}>
          <summary>
            <span>{item.question}</span>
            <span className={c.faqIcon} aria-hidden="true" />
          </summary>
          <p>
            <Rich text={item.answer} />
          </p>
        </details>
      ))}
    </div>
  );
}

export const faqsCrumbs: Crumb[] = [...planVisitCrumbs, { label: 'FAQs', href: '/faqs/' }];

/** FAQ hub: category chips jump to six sections. Service questions stay on service pages. */
export function FaqsV2() {
  return (
    <ShellV2 currentPath="/faqs/" closing="Ready when *you are.*">
      <PageHead
        crumbs={faqsCrumbs}
        title="Frequently asked *questions*"
        lead="Short, straight answers about booking, your visit, payment and our two salons. Pick a topic to jump to it."
      >
        <ChipNav label="FAQ categories" items={faqCategories.map((cat) => ({ label: cat.label, href: `#${cat.id}` }))} />
      </PageHead>

      <div className={`container ${c.section} ${c.faqGroups}`}>
        {faqCategories.map((cat) => (
          <section key={cat.id} id={cat.id} className={`${c.faqGroup} ${c.anchor}`} aria-labelledby={`${cat.id}-title`}>
            <div className={c.faqGroupHead}>
              <h2 id={`${cat.id}-title`}>{cat.label}</h2>
              <p>{cat.intro}</p>
              {cat.more && <TextLink href={cat.more.href}>{cat.more.label}</TextLink>}
            </div>
            <FaqList items={cat.items} />
          </section>
        ))}
      </div>

      <section className={`container ${c.section}`} aria-labelledby="faq-more">
        <div className={c.contact}>
          <h2 id="faq-more">
            A question about <em>a service?</em>
          </h2>
          <p>Questions about a particular service, such as how long it takes or what it includes, are answered on its own page, next to its price and time.</p>
          <div className={c.proseActions}>
            <Pill href="/services/" variant="solid">
              Browse services
            </Pill>
            <BookButton />
          </div>
        </div>
      </section>
    </ShellV2>
  );
}
