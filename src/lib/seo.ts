/**
 * JSON-LD builders. Structured data is how search engines and AI agents read
 * facts (address, services, prices) without guessing from layout. Only publish
 * values the owner has confirmed; keep these in sync with visible page content.
 */
import { site } from '../data/site';
import type { Location } from '../data/locations';
import type { Service } from '../data/services';
import { isoDuration } from './format';

type JsonLd = Record<string, unknown>;

export interface Crumb {
  label: string;
  href: string;
}

const abs = (origin: string, path: string) => new URL(path, origin).toString();

/**
 * One NailSalon block per salon (Nov 23, 2026). Meraki is positioned as a nail
 * salon, never a "day spa" (the owner, Nov 24, 2026). Name, address and
 * phone are written exactly as on the salon's Google Business Profile, and
 * sameAs links that profile so search engines join the page to it. Geo, hours
 * and the map link are added by the location page, which has them.
 */
export function nailSalonSchema(location: Location & { googleProfileUrl?: string; bookingUrl?: string }, origin: string): JsonLd {
  const page = abs(origin, `/locations/${location.slug}/`);
  return {
    '@context': 'https://schema.org',
    '@type': 'NailSalon',
    '@id': abs(origin, `/locations/${location.slug}/#business`),
    name: location.gbpName,
    alternateName: `${site.name} ${location.name}`,
    url: page,
    telephone: location.phone,
    image: abs(origin, location.image.src),
    parentOrganization: { '@id': abs(origin, '/#organization') },
    address: {
      '@type': 'PostalAddress',
      streetAddress: location.street,
      addressLocality: location.city,
      addressRegion: location.region,
      postalCode: location.postalCode,
      addressCountry: 'US',
    },
    areaServed: [location.city, ...location.nearbyTowns].map((town) => ({ '@type': 'City', name: town.includes(',') ? town : `${town}, ${location.region}` })),
    sameAs: [location.googleProfileUrl, ...Object.values(site.social)].filter(Boolean),
    ...(location.bookingUrl && {
      potentialAction: {
        '@type': 'ReserveAction',
        target: { '@type': 'EntryPoint', urlTemplate: location.bookingUrl, actionPlatform: ['http://schema.org/DesktopWebPlatform', 'http://schema.org/MobileWebPlatform'] },
        result: { '@type': 'Reservation', name: `Appointment at ${site.name} ${location.name}` },
      },
    }),
  };
}

export function serviceSchema(service: Service, origin: string): JsonLd {
  const main = service.options[0];
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.name,
    serviceType: service.familyName,
    url: abs(origin, `/services/${service.slug}/`),
    provider: { '@type': 'Organization', name: site.name, url: origin },
    areaServed: ['Lynnfield, MA', 'Newburyport, MA'],
    ...(typeof main?.price === 'number' && {
      offers: service.options
        .filter((o) => typeof o.price === 'number')
        .map((o) => ({
          '@type': 'Offer',
          name: o.name,
          price: o.price,
          priceCurrency: 'USD',
        })),
    }),
    ...(service.minutes && { timeRequired: isoDuration(service.minutes) }),
  };
}

export function breadcrumbSchema(crumbs: Crumb[], origin: string): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.label,
      item: abs(origin, c.href),
    })),
  };
}

export function faqSchema(items: { question: string; answer: string }[]): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((i) => ({
      '@type': 'Question',
      name: i.question,
      // Answers may carry [label](/path/) links for the page; search data gets the plain words.
      acceptedAnswer: { '@type': 'Answer', text: i.answer.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1') },
    })),
  };
}

export function articleSchema(
  a: { title: string; description: string; slug: string; published: string; updated?: string; author: string; image?: string },
  origin: string,
): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: a.title,
    description: a.description,
    url: abs(origin, `/journal/${a.slug}/`),
    datePublished: a.published,
    dateModified: a.updated ?? a.published,
    author: { '@type': 'Organization', name: a.author },
    publisher: { '@type': 'Organization', name: site.name, url: origin },
    ...(a.image && { image: abs(origin, a.image) }),
  };
}
