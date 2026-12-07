import { Accordion } from '../components/Accordion/Accordion';
import { Breadcrumbs } from '../components/Breadcrumbs/Breadcrumbs';
import { Button } from '../components/Button/Button';
import { CTABand } from '../components/CTABand/CTABand';
import { PageShell } from '../components/PageShell/PageShell';
import { SectionHeading } from '../components/SectionHeading/SectionHeading';
import { policies, sanitation } from '../data/policies';
import t from './templates.module.css';

export function PoliciesPage() {
  return (
    <PageShell currentPath="/policies/">
      <div className={`container ${t.pageTop}`}>
        <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Spa policies', href: '/policies/' }]} />
        <SectionHeading
          level="h1"
          eyebrow="Spa policies"
          title="Good to know *before you visit.*"
          intro="These policies keep every visit relaxed, on time and safe for guests and our team."
        />
      </div>

      <section className={`container ${t.section}`} aria-labelledby="policies-list">
        <SectionHeading id="policies-list" title="Booking, payment *and visits.*" />
        <Accordion items={policies} openFirst />
      </section>

      <section className={`${t.section} ${t.tint}`} aria-labelledby="policies-clean">
        <div className="container">
          <SectionHeading
            id="policies-clean"
            title="Clean, *every time.*"
            intro="Our sanitation standards are strict because your health comes first."
          />
          <ul className={t.checklist}>
            {sanitation.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <CTABand
        title="Questions about *a policy?*"
        body="Call either location or email info@merakispainc.com."
        actions={<Button href="/before-you-book/">Before you book</Button>}
      />
    </PageShell>
  );
}
