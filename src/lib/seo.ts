/**
 * JSON-LD builders. Structured data is how search engines and AI agents read
 * facts (address, services, prices) without guessing from layout. Only publish
 * values the owner has confirmed; keep these in sync with visible page content.
 */
import { site } from '../data/site';
import type { SiteImage } from '../data/images';
import type { Location } from '../data/locations';
import type { Service } from '../data/services';
import { jobDescriptionHtml, type Job } from '../data/jobs';
import { isoDuration } from './format';

type JsonLd = Record<string, unknown>;

export interface Crumb {
  label: string;
  href: string;
}

const abs = (origin: string, path: string) => new URL(path, origin).toString();

/**
 * The home page's one WebSite block. Google reads the site name from here; the
 * other name, the @id and the publisher (the Organization on the same page)
 * were added Dec 25, 2026 to make that name clearer.
 */
export function webSiteSchema(origin: string): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': abs(origin, '/#website'),
    name: site.name,
    alternateName: ['Meraki Spa Inc.'],
    url: abs(origin, '/'),
    publisher: { '@id': abs(origin, '/#organization') },
  };
}

/**
 * The home page's WebPage block (Dec 31, 2026). It names the picture Google may show beside the search result
 * (primaryImageOfPage; the page's og:image names the same file). Google still picks the picture itself, and asks
 * for a real, relevant one: no logo, no text and nothing generic. The image must be on the page.
 */
export function homePageSchema(image: SiteImage, origin: string): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': abs(origin, '/#webpage'),
    url: abs(origin, '/'),
    isPartOf: { '@id': abs(origin, '/#website') },
    about: { '@id': abs(origin, '/#organization') },
    primaryImageOfPage: { '@type': 'ImageObject', url: abs(origin, image.src), width: image.width, height: image.height, caption: image.alt },
  };
}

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
    // A plain price band, not a range worked out from the menu (cleared Dec 14, 2026).
    priceRange: '$$',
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

/**
 * JobPosting for one role page (Dec 9, 2026; SEO's notes). Facts nobody has
 * confirmed are left out, never filled with a guess. Without a datePosted
 * (required by Google) there is no markup at all. The page prints it only for
 * an open role on the live site (CAREERS_LIVE).
 */
export function jobPostingSchema(job: Job, salons: Location[], origin: string): JsonLd | null {
  if (!job.open || !job.datePosted) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'JobPosting',
    title: job.title,
    description: jobDescriptionHtml(job),
    identifier: { '@type': 'PropertyValue', name: site.name, value: job.roleId },
    datePosted: job.datePosted,
    // End of the closing day, Eastern time. -05:00 is standard time (November to March); a closing
    // date in daylight saving time (March to November) needs -04:00.
    ...(job.validThrough && { validThrough: `${job.validThrough}T23:59:59-05:00` }),
    ...(job.employmentType && { employmentType: job.employmentType.length === 1 ? job.employmentType[0] : job.employmentType }),
    // false: applying means sending an email, not finishing a form on the job page itself.
    directApply: false,
    hiringOrganization: {
      '@type': 'Organization',
      '@id': abs(origin, '/#organization'),
      name: site.name,
      sameAs: abs(origin, '/'),
      logo: abs(origin, '/brand/meraki-swan-teal@2x.png'),
    },
    jobLocation: salons.map((l) => ({
      '@type': 'Place',
      address: { '@type': 'PostalAddress', streetAddress: l.street, addressLocality: l.city, addressRegion: l.region, postalCode: l.postalCode, addressCountry: 'US' },
    })),
    ...(job.pay && {
      baseSalary: {
        '@type': 'MonetaryAmount',
        currency: 'USD',
        value: { '@type': 'QuantitativeValue', ...(job.pay.max ? { minValue: job.pay.min, maxValue: job.pay.max } : { value: job.pay.min }), unitText: 'HOUR' },
      },
    }),
  };
}
