import { Button } from '../components/Button/Button';
import { FamilyCard } from '../components/FamilyCard/FamilyCard';
import { GiftCardSection } from '../components/GiftCardSection/GiftCardSection';
import { Hero } from '../components/Hero/Hero';
import { LocationCard } from '../components/LocationCard/LocationCard';
import { PageShell } from '../components/PageShell/PageShell';
import { SectionHeading } from '../components/SectionHeading/SectionHeading';
import { generatedImages } from '../data/generatedImages';
import { locations } from '../data/locations';
import { families, servicesInFamily } from '../data/services';
import { site } from '../data/site';
import { ArticleCard } from '../journal/ArticleCard/ArticleCard';
import type { ArticleSummary } from '../journal/types';
import t from './templates.module.css';

export function HomePage({ articles = [] }: { articles?: ArticleSummary[] }) {
  const featured = families.filter((f) => !['add-ons', 'packages', 'massage'].includes(f.slug));
  return (
    <PageShell currentPath="/">
      <Hero
        eyebrow="Lynnfield & Newburyport, MA"
        title="Time *for you.*"
        lead="Self-care is a necessity, not a luxury. Slow down, relax and take an hour that is reserved just for you."
        image={generatedImages['home/self-care-hero']}
        actions={
          <>
            <Button href="/services/">Find your service</Button>
            <Button href={site.bookingUrl} variant="secondary" rel="noopener">
              Book now
            </Button>
          </>
        }
      />

      <section className={`container ${t.section}`} aria-labelledby="home-services">
        <SectionHeading
          id="home-services"
          eyebrow="The menu"
          title="Find the right *service for you.*"
          intro="Nails, lashes, brows, facials and waxing, with the price and time up front and a provider matched to the look you want."
          action={
            <Button href="/services/" variant="secondary">
              All services
            </Button>
          }
        />
        <div className={t.grid3}>
          {featured.map((f) => (
            <FamilyCard key={f.slug} family={f} count={servicesInFamily(f.slug).length} />
          ))}
        </div>
      </section>

      <GiftCardSection />

      <section className={t.section} aria-labelledby="home-how">
        <div className="container">
          <SectionHeading id="home-how" eyebrow="How it works" title="Three steps to *your* visit." />
          <ol className={t.steps}>
            <li>
              <h3>Choose your service</h3>
              <p>Browse by family or search the full menu. Every service shows its base price and time.</p>
            </li>
            <li>
              <h3>Pick a location and provider</h3>
              <p>See what each salon offers and find the artist whose specialties match your look.</p>
            </li>
            <li>
              <h3>Book your time</h3>
              <p>Choose a time that works and arrive knowing what to expect.</p>
            </li>
          </ol>
        </div>
      </section>

      <section className={`container ${t.section}`} aria-labelledby="home-locations">
        <SectionHeading id="home-locations" eyebrow="Visit us" title="Two salons, *one Meraki.*" />
        <div className={t.grid2}>
          {locations.map((l) => (
            <LocationCard key={l.slug} location={l} />
          ))}
        </div>
      </section>

      {articles.length > 0 && (
        <section className={`container ${t.section}`} aria-labelledby="home-journal">
          <SectionHeading
            id="home-journal"
            eyebrow="Journal"
            title="Know before *you go.*"
            action={
              <Button href="/journal/" variant="secondary">
                All guides
              </Button>
            }
          />
          <div className={t.grid3}>
            {articles.slice(0, 3).map((a) => (
              <ArticleCard key={a.slug} article={a} />
            ))}
          </div>
        </section>
      )}

    </PageShell>
  );
}
