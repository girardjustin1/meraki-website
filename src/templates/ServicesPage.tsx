import type { ReactNode } from 'react';
import { Breadcrumbs } from '../components/Breadcrumbs/Breadcrumbs';
import { Button } from '../components/Button/Button';
import { CTABand } from '../components/CTABand/CTABand';
import { Notice } from '../components/Notice/Notice';
import { PageShell } from '../components/PageShell/PageShell';
import { SectionHeading } from '../components/SectionHeading/SectionHeading';
import t from './templates.module.css';

/**
 * `finder` is the ServiceFinder island. Astro passes it in with client:visible
 * so only the finder ships JavaScript; the rest of the page stays static HTML.
 */
export function ServicesPage({ finder }: { finder?: ReactNode }) {
  return (
    <PageShell currentPath="/services/">
      <div className={`container ${t.pageTop}`}>
        <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Services', href: '/services/' }]} />
        <SectionHeading
          level="h1"
          eyebrow="Services"
          title="Every service, *one place.*"
          intro="Compare base prices and times across nails, lashes, brows, facials, HydraFacials and waxing at both locations."
        />
        <Notice tone="availability" title="Location availability">
          Facials and HydraFacials are offered in Lynnfield. Massage resumes in Lynnfield in January 2027 and is not offered in Newburyport.
        </Notice>
      </div>
      <div className={`container ${t.section}`}>{finder}</div>
      <CTABand
        title="Not sure *where to start?*"
        body="Our before-you-book guide explains timing, add-ons and what to expect."
        actions={<Button href="/before-you-book/">Before you book</Button>}
      />
    </PageShell>
  );
}
