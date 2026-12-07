import { policies, sanitation } from '../../data/policies';
import { Accent } from '../../lib/Accent';
import { DarkBand } from '../components/sections';
import { ShellV2 } from '../components/ShellV2';
import { CheckIcon, Pill, type Crumb } from '../components/ui';
import { FaqList } from './FaqsV2';
import { CallPills, ChipNav, PageHead, planVisitCrumbs } from './PlanVisitV2';
import c from './company.module.css';

export const policiesCrumbs: Crumb[] = [...planVisitCrumbs, { label: 'Spa policies', href: '/policies/' }];

/** Presentation only: which policies sit under which heading. The text is policies.ts, untouched. */
const groups: { id: string; title: string; intro: string; names: string[] }[] = [
  {
    id: 'booking',
    title: 'Booking *and timing*',
    intro: 'Reserving your time, arriving, and what happens if plans change.',
    names: ['Reservations', 'Arrivals', 'Lateness', 'Cancellations and no-shows'],
  },
  {
    id: 'payment',
    title: 'Payment *and care*',
    intro: 'How to pay, gratuity, refunds and touch-ups after a nail service.',
    names: ['Payment', 'Gratuity', 'Refunds', 'Nail care after your service'],
  },
  {
    id: 'health',
    title: 'Health *and safety*',
    intro: 'What we need to know, and when we will ask you to wait.',
    names: ['If you are sick', 'Medical conditions', 'Health and safety'],
  },
  {
    id: 'salon',
    title: 'In *the salon*',
    intro: 'A few courtesies that keep the spa calm for everyone.',
    names: ['Valuables', 'Spa etiquette', 'Refusal of service', 'Pets'],
  },
];

const grouped = groups.map((g) => ({ ...g, items: policies.filter((p) => g.names.includes(p.question)) }));
// A policy added to the data later still shows, even before it is given a group.
const placed = new Set(groups.flatMap((g) => g.names));
const ungrouped = policies.filter((p) => !placed.has(p.question));
const sections = ungrouped.length ? [...grouped, { id: 'more', title: 'More *to know*', intro: '', names: [], items: ungrouped }] : grouped;

export function PoliciesV2() {
  return (
    <ShellV2 currentPath="/policies/">
      <PageHead crumbs={policiesCrumbs} title="Spa *policies*" lead="Good to know before you visit. These policies keep every visit relaxed, on time and safe for guests and our team.">
        <ChipNav
          label="Policy sections"
          items={[...sections.map((g) => ({ label: g.title.replace(/\*/g, ''), href: `#${g.id}` })), { label: 'Sanitation', href: '#clean' }]}
        />
      </PageHead>

      <div className={`container ${c.section} ${c.faqGroups}`}>
        {sections.map((g, i) => (
          <section key={g.id} id={g.id} className={`${c.faqGroup} ${c.anchor}`} aria-labelledby={`${g.id}-title`}>
            <div className={c.faqGroupHead}>
              <h2 id={`${g.id}-title`}>
                <Accent text={g.title} />
              </h2>
              {g.intro && <p>{g.intro}</p>}
            </div>
            <FaqList items={g.items} openFirst={i === 0} />
          </section>
        ))}
      </div>

      <div id="clean" className={c.anchor}>
        <DarkBand id="clean-title" title="Clean, *every time*" lead="Our sanitation standards are strict because your health comes first.">
          <ul className={c.cleanList}>
            {sanitation.map((item) => (
              <li key={item}>
                <span className={c.cleanDot}>
                  <CheckIcon />
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </DarkBand>
      </div>

      <section className={`container ${c.section}`} aria-labelledby="policy-help">
        <div className={c.contact}>
          <h2 id="policy-help">
            Questions about <em>a policy?</em>
          </h2>
          <p>
            Call either location or email <a href="mailto:info@merakispainc.com">info@merakispainc.com</a>.
          </p>
          <div className={c.proseActions}>
            <CallPills />
            <Pill href="/before-you-book/" variant="solid">
              Before you book
            </Pill>
          </div>
        </div>
      </section>
    </ShellV2>
  );
}
