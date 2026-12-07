import { Breadcrumbs } from '../components/Breadcrumbs/Breadcrumbs';
import { Button } from '../components/Button/Button';
import { CTABand } from '../components/CTABand/CTABand';
import { ConceptImage } from '../components/ConceptImage/ConceptImage';
import { FamilyCard } from '../components/FamilyCard/FamilyCard';
import { LocationCard } from '../components/LocationCard/LocationCard';
import { Notice } from '../components/Notice/Notice';
import { PageShell } from '../components/PageShell/PageShell';
import { ProviderCard } from '../components/ProviderCard/ProviderCard';
import { SectionHeading } from '../components/SectionHeading/SectionHeading';
import type { Location } from '../data/locations';
import { providers } from '../data/providers';
import { families, servicesInFamily } from '../data/services';
import { site } from '../data/site';
import t from './templates.module.css';

export function LocationPage({ location }: { location: Location }) {
  const offered = families.filter((f) => !location.unavailableFamilies.includes(f.slug) && !['add-ons', 'packages'].includes(f.slug));
  const team = providers.filter((p) => p.locations.includes(location.name as 'Lynnfield' | 'Newburyport'));
  return (
    <PageShell currentPath={`/locations/${location.slug}/`}>
      <div className={`container ${t.pageTop}`}>
        <Breadcrumbs
          items={[
            { label: 'Home', href: '/' },
            { label: location.name, href: `/locations/${location.slug}/` },
          ]}
        />
        <div className={t.split}>
          <div className={t.stack}>
            <SectionHeading
              level="h1"
              eyebrow={`${location.city}, ${location.region}`}
              title={`Meraki *${location.name}.*`}
              intro={location.summary}
            />
            <LocationCard location={location} showImage={false} headingLevel="h2" />
            {location.availabilityNote && (
              <Notice tone="availability" title="What’s offered here">
                {location.availabilityNote}
              </Notice>
            )}
          </div>
          <ConceptImage image={location.image} ratio="4 / 5" priority />
        </div>
      </div>

      {location.photos.length > 1 && (
        <section className={`container ${t.section}`} aria-labelledby="loc-photos">
          <SectionHeading id="loc-photos" eyebrow="The salon" title={`Inside *${location.name}.*`} />
          <div className={t.grid3}>
            {location.photos.slice(1).map((p) => (
              <ConceptImage key={p.src} image={p} ratio="3 / 2" />
            ))}
          </div>
        </section>
      )}

      <section className={`container ${t.section}`} aria-labelledby="loc-services">
        <SectionHeading id="loc-services" eyebrow="Services" title={`Available in *${location.name}.*`} />
        <div className={t.grid3}>
          {offered.map((f) => (
            <FamilyCard key={f.slug} family={f} count={servicesInFamily(f.slug).length} />
          ))}
        </div>
      </section>

      {team.length > 0 && (
        <section className={`${t.section} ${t.tint}`} aria-labelledby="loc-team">
          <div className="container">
            <SectionHeading id="loc-team" eyebrow="Team" title="Meet *your people.*" intro="Sample profiles show the format. Real team bios replace these before launch." />
            <div className={t.grid2}>
              {team.map((p) => (
                <ProviderCard key={p.slug} provider={p} />
              ))}
            </div>
          </div>
        </section>
      )}

      <CTABand
        title={`Book in *${location.name}.*`}
        actions={
          <Button href={site.bookingUrl} rel="noopener">
            Book now
          </Button>
        }
      />
    </PageShell>
  );
}
