import { Breadcrumbs } from '../components/Breadcrumbs/Breadcrumbs';
import { Notice } from '../components/Notice/Notice';
import { PageShell } from '../components/PageShell/PageShell';
import { ProviderCard } from '../components/ProviderCard/ProviderCard';
import { SectionHeading } from '../components/SectionHeading/SectionHeading';
import { providers } from '../data/providers';
import t from './templates.module.css';

export function TeamPage() {
  return (
    <PageShell currentPath="/team/">
      <div className={`container ${t.pageTop}`}>
        <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Team', href: '/team/' }]} />
        <SectionHeading
          level="h1"
          eyebrow="Our team"
          title="The people *behind the polish.*"
          intro="Find the artist whose specialties match the look you want, at the location that suits you."
        />
        <Notice tone="concept" title="Sample profiles">
          These profiles demonstrate the format. They are not real Meraki staff and will be replaced with approved bios and specialties. Photos are optional, since many of the team prefer not to be pictured.
        </Notice>
      </div>
      <section className={`container ${t.section}`} aria-label="Team members">
        <div className={t.grid2}>
          {providers.map((p) => (
            <ProviderCard key={p.slug} provider={p} />
          ))}
        </div>
      </section>
    </PageShell>
  );
}
