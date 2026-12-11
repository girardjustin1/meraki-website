import type { ReactNode } from 'react';
import { families, isPublishedService, servicesInFamily } from '../../data/services';
import { journalVisible } from '../../config/launch.mjs';
import { journalCategories, topicSlug, type ArticleSummary } from '../../journal/types';
import { stripAccent } from '../../lib/Accent';
import { url } from '../../lib/asset';
import { ShellV2 } from '../components/ShellV2';
import type { Crumb } from '../components/ui';
import { extraFamilies, locationsV2, mainFamilies } from '../data/site';
import { PageHead } from './PlanVisitV2';
import c from './company.module.css';

export const sitemapCrumbs: Crumb[] = [
  { label: 'Home', href: '/' },
  { label: 'Sitemap', href: '/sitemap/' },
];

interface LinkItem {
  label: string;
  href: string;
}

const LinkList = ({ links }: { links: LinkItem[] }) => (
  <ul className={c.mapList}>
    {links.map((l) => (
      <li key={l.href}>
        <a href={url(l.href)}>{l.label}</a>
      </li>
    ))}
  </ul>
);

function Group({ id, title, links, children }: { id: string; title: string; links?: LinkItem[]; children?: ReactNode }) {
  return (
    <section className={c.mapGroup} aria-labelledby={id}>
      <h2 id={id}>{title}</h2>
      {links && <LinkList links={links} />}
      {children}
    </section>
  );
}

/** Menu names can carry a dash from the price list; the page copy never does. */
const plain = (name: string) => name.replace(/\s+—\s+/g, ': ');

/** Menu order: the seven main families, then add-ons and packages. */
const familyOrder = [...mainFamilies, ...extraFamilies];

export interface SitemapV2Props {
  /** Journal articles, passed in by the route from the content collection (the same list the Journal index shows). */
  articles?: ArticleSummary[];
}

/** HTML sitemap: every page of the site, grouped the way the navigation is. */
export function SitemapV2({ articles = [] }: SitemapV2Props) {
  const serviceCount = families.reduce((n, f) => n + servicesInFamily(f.slug).filter(isPublishedService).length, 0);

  return (
    <ShellV2 currentPath="/sitemap/">
      <PageHead crumbs={sitemapCrumbs} title="Sitemap" lead="Every page on the site, in one list." />

      <div className={`container ${c.section} ${c.mapGroups}`}>
        <div className={c.mapRow}>
          <Group
            id="map-main"
            title="Start here"
            links={[
              { label: 'Home', href: '/' },
              { label: 'All services', href: '/services/' },
              { label: 'Book now', href: '/book/' },
            ]}
          />
          <Group
            id="map-locations"
            title="Locations"
            links={[{ label: 'Both locations', href: '/locations/' }, ...locationsV2.map((l) => ({ label: `Meraki Spa ${l.name}`, href: `/locations/${l.slug}/` }))]}
          />
          <Group
            id="map-visit"
            title="Plan your visit"
            links={[
              { label: 'Plan your visit', href: '/plan-your-visit/' },
              { label: 'Before you book', href: '/before-you-book/' },
              { label: 'Spa policies', href: '/policies/' },
              { label: 'FAQs', href: '/faqs/' },
              { label: 'Gift cards', href: '/gift-cards/' },
            ]}
          />
          <Group
            id="map-about"
            title="About"
            links={[
              { label: 'About Meraki', href: '/about/' },
              // The Journal is linked only once it is published (JOURNAL_LAUNCH in src/config/launch.mjs).
              ...(journalVisible ? [{ label: 'Journal', href: '/journal/' }] : []),
            ]}
          />
        </div>

        <Group id="map-services" title="Services">
          <p className={c.mapNote}>
            {familyOrder.length} service families and {serviceCount} services, each with its price and time. <a href={url('/services/')}>See all services</a>.
          </p>
          <div className={c.mapFamilies}>
            {familyOrder.map((f) => (
              <div key={f.slug} className={c.mapFamily}>
                <h3>
                  <a href={url(`/services/${f.slug}/`)}>{f.name}</a>
                </h3>
                <LinkList links={servicesInFamily(f.slug).filter(isPublishedService).map((sv) => ({ label: plain(sv.name), href: `/services/${sv.slug}/` }))} />
              </div>
            ))}
          </div>
        </Group>

        {journalVisible && (
        <Group id="map-journal" title="Journal">
          <div className={c.mapFamilies}>
            <div className={c.mapFamily}>
              <h3>Topics</h3>
              <LinkList links={[{ label: 'All guides', href: '/journal/' }, ...journalCategories.filter((t) => articles.some((a) => a.category === t)).map((t) => ({ label: t, href: `/journal/topic/${topicSlug(t)}/` }))]} />
            </div>
            {articles.length > 0 && (
              <div className={c.mapFamily}>
                <h3>Guides</h3>
                <LinkList links={articles.map((a) => ({ label: stripAccent(a.title), href: `/journal/${a.slug}/` }))} />
              </div>
            )}
          </div>
        </Group>
        )}

        {/* Dec 11, 2026: the footer's legal pages. Spa policies stays under Plan your visit. */}
        <Group
          id="map-legal"
          title="Legal"
          links={[
            { label: 'Privacy Policy', href: '/privacy/' },
            { label: 'Terms of Use', href: '/terms/' },
          ]}
        />
      </div>
    </ShellV2>
  );
}
