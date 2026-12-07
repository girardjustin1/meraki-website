/**
 * Project record › About this record: the salons at a glance. Facts come from
 * the data files, so the page cannot drift from the site.
 */
import { serviceRecords } from '../../data/services.generated';
import { reviewsFetched } from '../../v2/data/reviews';
import { locationsV2, mainFamilies, totalReviewCount } from '../../v2/data/site';
import { Card, CardGrid, Facts, NOV15, story } from '../components';

const fetched = new Date(`${reviewsFetched}T12:00:00Z`).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' });

export const AtAGlance = () => (
  <Facts
    items={[
      ['2', 'Salons on the North Shore of Massachusetts'],
      [String(mainFamilies.length), 'Service families'],
      [String(serviceRecords.length), 'Services with prices and times'],
      [String(totalReviewCount), `Google reviews across both salons (${fetched})`],
    ]}
  />
);

export const Salons = () => (
  <CardGrid min={420}>
    {locationsV2.map((l) => (
      <Card
        key={l.slug}
        image={l.photos[0]}
        imageRatio="16 / 9"
        eyebrow={`${l.rating} on Google · ${l.reviewCount} reviews`}
        title={`Meraki Spa ${l.name}`}
        tone="soft"
        href={story(`${NOV15}/Locations`, l.name)}
        cta={`Open the ${l.name} page`}
      >
        <p>
          {l.street}, {l.city}, {l.region} {l.postalCode} · {l.phone}
        </p>
        <p>{l.summary}</p>
        {l.availabilityNote && <p>{l.availabilityNote}</p>}
      </Card>
    ))}
  </CardGrid>
);
