/**
 * Research › Reviews & maps. The numbers and the live samples come from the
 * review snapshot and the real components, so this page shows the feed as it
 * is today.
 */
import data from '../../v2/data/reviews.json';
import { allReviews, reviewsFetched } from '../../v2/data/reviews';
import { locationsV2 } from '../../v2/data/site';
import { DocTable, Facts, SITE_KIT, StoryFrame, story } from '../components';

const day = (iso: string) => new Date(`${iso}T12:00:00Z`).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' });

export const fetchedOn = day(reviewsFetched);

export const SnapshotFacts = () => (
  <Facts
    items={[
      ...locationsV2.map((l): [string, string] => [`${l.rating.toFixed(1)}`, `${l.name}: Google rating from ${l.reviewCount} reviews`]),
      [String(allReviews.length), 'Reviews the site shows (those naming staff are hidden, Nov 30)'],
      [fetchedOn, 'Date of the snapshot'],
    ]}
  />
);

const stats = data.stats;

/** What the latest fetch returned (Nov 30: every review on both profiles) and how the curation rules cut it down. */
export const SnapshotTable = () => (
  <DocTable caption={`From src/v2/data/reviews.json, fetched ${fetchedOn}. Every review on both Google profiles was read; five-star reviews with text are stored, and those naming staff or out of date are not shown.`}>
    <table>
      <thead>
        <tr>
          <th scope="col">Salon</th>
          <th scope="col">Reviews read</th>
          <th scope="col">Five stars</th>
          <th scope="col">Three stars or fewer</th>
          <th scope="col">No text</th>
          <th scope="col">Shown on the site</th>
        </tr>
      </thead>
      <tbody>
        {locationsV2.map((l) => (
          <tr key={l.slug}>
            <td>{l.name}</td>
            <td>{stats[l.slug].fetched}</td>
            <td>{stats[l.slug].fiveStar}</td>
            <td>{stats[l.slug].threeOrBelow}</td>
            <td>{stats[l.slug].noText}</td>
            <td>{allReviews.filter((r) => r.location === l.slug).length}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </DocTable>
);

const storyId = (name: string) => story(`${SITE_KIT}/Sections`, name).split('/story/')[1];

/** The real carousel, with the real reviews, at desktop width. */
export const LiveCarousel = () => (
  <StoryFrame
    id={storyId('Reviews')}
    title="The review carousel"
    height={730}
    caption="The live ReviewCarousel with the current snapshot, shown at desktop width and scaled to fit. It scrolls sideways by swipe; the arrow buttons are added when the page's script runs."
  />
);

/** The real locations section: both salons beside the map. */
export const LiveMap = () => (
  <StoryFrame
    id={storyId('Locations')}
    title="The locations section with its map"
    height={1075}
    caption="The live LocationsSection: MapLibre with OpenFreeMap's pale style and a swan pin for each salon. The map starts loading about 300px before it scrolls into view."
  />
);
