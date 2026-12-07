import { Accordion } from '../components/Accordion/Accordion';
import { Breadcrumbs } from '../components/Breadcrumbs/Breadcrumbs';
import { Button } from '../components/Button/Button';
import { CTABand } from '../components/CTABand/CTABand';
import { Hero } from '../components/Hero/Hero';
import { Notice } from '../components/Notice/Notice';
import { PageShell } from '../components/PageShell/PageShell';
import { SectionHeading } from '../components/SectionHeading/SectionHeading';
import { images } from '../data/images';
import { site } from '../data/site';
import { url } from '../lib/asset';
import t from './templates.module.css';

export const beforeYouBookFaq = [
  {
    question: 'What does the base price include?',
    answer: 'The base price covers the service as listed. Nail art, removals, upgrades and add-ons are priced separately and confirmed before your provider starts.',
  },
  {
    question: 'Which services are offered at each location?',
    answer: 'Nails, lashes, brows and waxing are listed at both locations. Facials and HydraFacials are offered in Lynnfield. Massage resumes in Lynnfield in January 2027 and is not offered in Newburyport.',
  },
  {
    question: 'How early should I arrive?',
    answer: 'Please arrive at least 15 minutes early to check in and choose your polish or dip color. There is a 10-minute grace period; see the spa policies for details.',
  },
];

export function BeforeYouBookPage() {
  return (
    <PageShell currentPath="/before-you-book/">
      <div className={`container ${t.pageTop}`}>
        <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Before you book', href: '/before-you-book/' }]} />
      </div>
      <div className={t.pageTop}>
        <Hero
          eyebrow="Visit guide"
          title="Before *you book.*"
          lead="Everything to know about choosing a service, timing, add-ons and what happens when you arrive."
          image={images.beautyConsult}
          actions={<Button href="/services/">Browse services</Button>}
        />
      </div>
      <section className={`container ${t.section}`} aria-labelledby="byb-steps">
        <SectionHeading id="byb-steps" title="Plan it *in three steps.*" />
        <ol className={t.steps}>
          <li>
            <h3>Pick the service</h3>
            <p>Use the service guides to compare options. Not sure? Choose the closest match and ask at your visit.</p>
          </li>
          <li>
            <h3>Check the location</h3>
            <p>Some services are offered at one salon only. Each service page shows where it is available.</p>
          </li>
          <li>
            <h3>Bring inspiration</h3>
            <p>Photos of the look you want help your provider confirm the time and any extras up front.</p>
          </li>
        </ol>
      </section>
      <section className={`container ${t.section}`} aria-labelledby="byb-faq">
        <SectionHeading id="byb-faq" title="Common *questions.*" />
        <Accordion items={beforeYouBookFaq} openFirst />
        <div style={{ marginTop: 'var(--space-6)' }}>
          <Notice tone="availability" title="Spa policies">
            Booking, late arrival, cancellation, payment and nail-care policies are all on one page.{' '}
            <a href={url('/policies/')}>Read the spa policies</a>.
          </Notice>
        </div>
      </section>
      <CTABand title="Ready to *book?*" actions={<Button href={site.bookingUrl} rel="noopener">Book now</Button>} />
    </PageShell>
  );
}
