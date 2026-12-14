import { journalVisible } from '../../config/launch.mjs';
import { publishedFamilies } from '../../data/services';
import { url } from '../../lib/asset';
import { ShellV2 } from '../components/ShellV2';
import { BookButton, Pill } from '../components/ui';
import { locationsV2, mainFamilySlugs } from '../data/site';
import { HubCards, PageHead } from './PlanVisitV2';
import c from './company.module.css';

/** The service families worth offering someone who landed on a dead link, in menu order. */
const popular = mainFamilySlugs.flatMap((slug) => publishedFamilies.filter((f) => f.slug === slug));

/**
 * 404. Old Wix links that had search traffic are redirected by the host
 * (vercel.json), so this page catches everything else: typos, very old links
 * and pages that were never there. It offers the three things people come
 * for: the menu, a salon, and booking. No breadcrumb trail, since the page has
 * no place in the site.
 */
export function NotFoundV2() {
  return (
    <ShellV2>
      <PageHead
        title="This page *wandered off*"
        lead="The link may be old, or the page may have moved. Here is the menu, both salons and the quickest way to book."
        actions={
          <>
            <BookButton />
            <Pill href="/services/" variant="outline">
              See the menu
            </Pill>
          </>
        }
      />

      <section className={`container ${c.section}`} aria-labelledby="nf-services">
        <h2 id="nf-services">Popular services</h2>
        <ul className={c.notFoundLinks}>
          {popular.map((f) => (
            <li key={f.slug}>
              <a href={url(`/services/${f.slug}/`)}>{f.name}</a>
            </li>
          ))}
          <li>
            <a href={url('/services/')}>All services</a>
          </li>
        </ul>
      </section>

      <section className={`container ${c.section}`} aria-labelledby="nf-salons">
        <h2 id="nf-salons">Our salons</h2>
        <ul className={c.notFoundSalons}>
          {locationsV2.map((l) => (
            <li key={l.slug} data-salon={l.slug}>
              <h3>
                <a href={url(`/locations/${l.slug}/`)}>Meraki Spa {l.name}</a>
              </h3>
              <p>
                {l.street}, {l.city}, {l.region} {l.postalCode}
                <br />
                <a href={l.tel}>{l.phone}</a>
              </p>
              <BookButton location={l.slug} label={`Book ${l.name}`} size="sm" button="not-found" />
            </li>
          ))}
        </ul>
      </section>

      <section className={`container ${c.section}`} aria-labelledby="nf-more">
        <h2 id="nf-more" className="visually-hidden">
          More help
        </h2>
        <HubCards
          columns={4}
          cards={[
            { title: 'Plan your visit', body: 'Policies, FAQs and what to expect.', href: '/plan-your-visit/', icon: 'checklist' },
            { title: 'Gift cards', body: 'Good for any service at either salon.', href: '/gift-cards/', icon: 'gift' },
            // The Journal is linked only once it is published (JOURNAL_LAUNCH); until then, the menu.
            journalVisible
              ? { title: 'Journal', body: 'Guides to nails, lashes, brows and skin.', href: '/journal/', icon: 'menu' }
              : { title: 'Services & prices', body: 'The full menu, with prices and times.', href: '/services/', icon: 'menu' },
            { title: 'Back to home', body: 'Start again from the home page.', href: '/', icon: 'pin' },
          ]}
        />
      </section>
    </ShellV2>
  );
}
