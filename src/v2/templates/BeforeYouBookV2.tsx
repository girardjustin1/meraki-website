import { images } from '../../data/images';
import { policies } from '../../data/policies';
import { DarkBand, ExpandPills, FaqSection } from '../components/sections';
import { ShellV2 } from '../components/ShellV2';
import { BookButton, Pill, SectionIntro, TextLink, type Crumb } from '../components/ui';
import { beforeYouBookFaqs } from '../data/faqs';
import { PageHead, planVisitCrumbs } from './PlanVisitV2';
import c from './company.module.css';

export const beforeYouBookCrumbs: Crumb[] = [...planVisitCrumbs, { label: 'Before you book', href: '/before-you-book/' }];

/** Carried over from the Nov 13 page. */
const steps = [
  { title: 'Pick the service', body: 'Use the service guides to compare options. Not sure? Choose the closest match and ask at your visit.' },
  { title: 'Check the location', body: 'Some services are offered at one salon only. Each service page shows where it is available.' },
  { title: 'Bring inspiration', body: 'Photos of the look you want help your provider confirm the time and any extras up front.' },
];

/**
 * The policies that matter on the day, under a plainer label. The detail is the
 * policy text itself, so this page can never disagree with /policies/.
 */
const onTheDay: [policy: string, label: string][] = [
  ['Arrivals', 'Arrive 15 minutes early'],
  ['Lateness', 'Call if you are running late'],
  ['Medical conditions', 'Tell us about your health'],
  ['If you are sick', 'Reschedule if you are unwell'],
  ['Spa etiquette', 'Keep it quiet'],
  ['Valuables', 'Leave valuables at home'],
];

const dayItems = onTheDay.flatMap(([policy, label]) => {
  const match = policies.find((p) => p.question === policy);
  return match ? [{ label, detail: match.answer }] : [];
});

export function BeforeYouBookV2() {
  return (
    <ShellV2 currentPath="/before-you-book/" closing="Ready to *book?*">
      <PageHead
        crumbs={beforeYouBookCrumbs}
        title="Before *you book*"
        lead="Everything to know about choosing a service, timing, add-ons and what happens when you arrive."
        image={images.beautyConsult}
        actions={
          <>
            <BookButton />
            <Pill href="/services/" variant="outline">
              Browse services
            </Pill>
          </>
        }
      />

      <section className={`container ${c.section}`} aria-labelledby="byb-steps">
        <SectionIntro id="byb-steps" title="Plan it in *three steps*" />
        <ol className={c.steps}>
          {steps.map((step, i) => (
            <li key={step.title} className={c.step}>
              <span className={c.stepNum} aria-hidden="true">
                {i + 1}
              </span>
              <h3>{step.title}</h3>
              <p>{step.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <DarkBand id="byb-day" title="On the day of *your visit*" lead="A few small things that keep your appointment relaxed and on time. Open any one for the detail.">
        <ExpandPills items={dayItems} />
        <div className={c.sectionActions}>
          <Pill href="/policies/" variant="light">
            Read the spa policies
          </Pill>
        </div>
      </DarkBand>

      <FaqSection id="byb-faq" title="Common *questions*" items={beforeYouBookFaqs}>
        <div className={c.faqAfter}>
          <TextLink href="/faqs/">All FAQs</TextLink>
          <TextLink href="/policies/">Spa policies</TextLink>
        </div>
      </FaqSection>
    </ShellV2>
  );
}
