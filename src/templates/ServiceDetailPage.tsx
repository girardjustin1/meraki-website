import { Accordion } from '../components/Accordion/Accordion';
import { Breadcrumbs } from '../components/Breadcrumbs/Breadcrumbs';
import { Button } from '../components/Button/Button';
import { CTABand } from '../components/CTABand/CTABand';
import { ConceptImage } from '../components/ConceptImage/ConceptImage';
import { Notice } from '../components/Notice/Notice';
import { PageShell } from '../components/PageShell/PageShell';
import { PriceTime } from '../components/PriceTime/PriceTime';
import { SectionHeading } from '../components/SectionHeading/SectionHeading';
import { ServiceCard } from '../components/ServiceCard/ServiceCard';
import { ServiceMenuTable } from '../components/ServiceMenuTable/ServiceMenuTable';
import { optionsWithNotes } from '../data/serviceNotes';
import { availabilityLabel, servicesInFamily, type Service } from '../data/services';
import { site } from '../data/site';
import t from './templates.module.css';

export interface ServiceDetailPageProps {
  service: Service;
  /** Plain-text FAQ shared with FAQPage structured data. */
  faq: { question: string; answer: string }[];
}

export const serviceFaq = (s: Service) => {
  const lynnfieldOnly = availabilityLabel(s.family) === 'Lynnfield only';
  return [
    {
      question: `Where can I book ${s.name}?`,
      answer: s.family === 'massage'
        ? 'Massage resumes at our Lynnfield location in January 2027. It is not offered in Newburyport.'
        : lynnfieldOnly
        ? `${s.name} is currently offered at our Lynnfield location.`
        : `${s.name} is listed at both Lynnfield and Newburyport. Availability depends on provider schedules.`,
    },
    {
      question: 'Is the listed price the final price?',
      answer: 'The menu price is the base service. Add-ons, removals and design time are priced separately and confirmed with your provider.',
    },
    {
      question: 'How should I prepare?',
      answer: 'Arrive a few minutes early and bring photos of any look you have in mind. See our before-you-book guide for details.',
    },
  ];
};

export function ServiceDetailPage({ service, faq }: ServiceDetailPageProps) {
  const related = servicesInFamily(service.family).filter((s) => s.slug !== service.slug).slice(0, 3);
  const restriction = availabilityLabel(service.family);
  const paused = service.family === 'massage';
  return (
    <PageShell currentPath="/services/">
      <div className={`container ${t.pageTop}`}>
        <Breadcrumbs
          items={[
            { label: 'Home', href: '/' },
            { label: 'Services', href: '/services/' },
            { label: service.name, href: `/services/${service.slug}/` },
          ]}
        />
        <div className={t.split}>
          <ConceptImage image={service.image} ratio="4 / 5" priority />
          <div className={`${t.stack} ${t.sticky}`}>
            <span className="eyebrow">{service.familyName}</span>
            <h1>{service.name}</h1>
            {service.description && <p className="lead">{service.description}</p>}
            <PriceTime
              price={service.fromPrice}
              minutes={service.minutes}
              from={service.options.length > 1}
              note="Menu snapshot from October 28, 2026. Confirm current pricing when you book."
            />
            {restriction && (
              <Notice tone="availability" title={restriction}>
                {paused
                  ? 'Massage resumes at our Lynnfield location in January 2027. It is not offered in Newburyport.'
                  : `${service.familyName} are currently offered at our Lynnfield location.`}
              </Notice>
            )}
            <div className={t.actions}>
              {!paused && (
                <Button href={site.bookingUrl} rel="noopener">
                  Book {service.name}
                </Button>
              )}
              <Button href="/before-you-book/" variant="secondary">
                Before you book
              </Button>
            </div>
          </div>
        </div>
      </div>

      <section className={`container ${t.section}`} aria-labelledby="options">
        <SectionHeading id="options" title="Options & *pricing.*" />
        <ServiceMenuTable caption={`${service.name} menu`} options={optionsWithNotes(service)} />
      </section>

      <section className={`container ${t.section}`} aria-labelledby="faq">
        <SectionHeading id="faq" title="Good *to know.*" />
        <Accordion items={faq} openFirst />
      </section>

      {related.length > 0 && (
        <section className={`${t.section} ${t.tint}`} aria-labelledby="related">
          <div className="container">
            <SectionHeading id="related" title={`More ${service.familyName.toLowerCase()}`} />
            <div className={t.grid3}>
              {related.map((s) => (
                <ServiceCard key={s.slug} service={s} availability={availabilityLabel(s.family)} />
              ))}
            </div>
          </div>
        </section>
      )}

      {!paused && <CTABand title="Ready when *you are.*" actions={<Button href={site.bookingUrl} rel="noopener">Book now</Button>} />}
    </PageShell>
  );
}
