import { BookingSteps } from '../components/BookingSteps/BookingSteps';
import { Breadcrumbs } from '../components/Breadcrumbs/Breadcrumbs';
import { Button } from '../components/Button/Button';
import { Chip } from '../components/Chip/Chip';
import { Notice } from '../components/Notice/Notice';
import { PageShell } from '../components/PageShell/PageShell';
import { SectionHeading } from '../components/SectionHeading/SectionHeading';
import { locations } from '../data/locations';
import type { Service } from '../data/services';
import { site } from '../data/site';
import { formatMinutes, formatPrice } from '../lib/format';
import t from './templates.module.css';

export interface BookPageProps {
  service: Service;
  step?: number;
  locationSlug?: string;
}

/**
 * Booking flow layout from the pitch. Today it hands off to Meevo; if a
 * supported booking API is confirmed, the step body becomes a live island.
 */
export function BookPage({ service, step = 2, locationSlug = 'lynnfield' }: BookPageProps) {
  const location = locations.find((l) => l.slug === locationSlug) ?? locations[0];
  return (
    <PageShell currentPath="/book/">
      <div className={`container ${t.pageTop}`}>
        <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Book', href: '/book/' }]} />
        <SectionHeading level="h1" eyebrow="Book a visit" title="Plan *your* visit." />
        <BookingSteps current={step} />
      </div>
      <div className={`container ${t.section}`}>
        <div className={t.split}>
          <section className={t.stack} aria-labelledby="step-title">
            <h2 id="step-title">Choose a location</h2>
            <div role="group" aria-label="Location" className={t.actions}>
              {locations.map((l) => (
                <Chip key={l.slug} selected={l.slug === location.slug}>
                  {l.name}
                </Chip>
              ))}
            </div>
            {location.availabilityNote && <Notice tone="availability">{location.availabilityNote}</Notice>}
            <Notice tone="concept" title="Prototype step">
              This layout shows the planned flow. Booking currently continues in Meraki’s online booking system.
            </Notice>
          </section>
          <aside className={`${t.panel} ${t.sticky}`} aria-labelledby="summary-title">
            <span className="eyebrow">Your visit</span>
            <h2 id="summary-title">{service.name}</h2>
            <dl className={t.summaryList}>
              <div>
                <dt>Service</dt>
                <dd>{service.options[0]?.name}</dd>
              </div>
              <div>
                <dt>Location</dt>
                <dd>{location.name}</dd>
              </div>
              <div>
                <dt>Base price</dt>
                <dd>{formatPrice(service.fromPrice)}</dd>
              </div>
              <div>
                <dt>Time</dt>
                <dd>{formatMinutes(service.minutes)}</dd>
              </div>
            </dl>
            <Button href={site.bookingUrl} fullWidth rel="noopener">
              Continue to booking
            </Button>
          </aside>
        </div>
      </div>
    </PageShell>
  );
}
