import { asset } from '../lib/asset';
import type { SiteImage } from './images';
import { srcSetFor } from './imageVariants.mjs';
import type { HolidayHours } from './holidayDates';

/**
 * Real photos of each salon.
 *
 * Lynnfield: found through Google Maps (the cover photo), Yelp and Wheree
 * listings (Nov 13, 2026). Fine for mocks; before launch get the originals and
 * permission from Meraki, since some may be guest uploads.
 *
 * Newburyport: four photos of the salon supplied for the website on Dec 8, 2026,
 * with no guest or staff member who can be recognised. They are cropped and
 * saved without camera data; the originals are not in the repo. The lobby photo
 * has the holiday tree in it, so it comes last: a location page shows the first
 * three, and the About page shows all four.
 */
const photo = (file: string, alt: string, width: number, height: number): SiteImage => {
  const src = asset(`/images/locations/${file}`);
  // The JPEG stays as `src`; every browser that reads `srcset` gets a WebP copy at the size it needs.
  return { src, srcSet: srcSetFor(src, width), alt, width, height };
};

const lynnfieldPhotos = [
  photo('lynnfield-manicure-bar.jpg', 'The Lynnfield manicure bar: cream swivel chairs, white shelving, a mirrored ceiling and a teal and gold leaf mural.', 1600, 1067),
  photo('lynnfield-stations.jpg', 'Nail stations along the leaf mural, with pedicure chairs and polish shelves in the Lynnfield salon.', 1600, 1067),
  photo('lynnfield-treatment-hall.jpg', 'A quiet hallway to the Lynnfield treatment rooms, with a lounge chair and marble counters.', 1600, 1067),
];

const newburyportPhotos = [
  photo('newburyport-pedicure-row.jpg', 'The pedicure row at Meraki Spa Newburyport: black pedicure chairs and stools along one wall.', 1600, 1067),
  photo('newburyport-front-desk.jpg', 'The front desk at Meraki Spa Newburyport, under a white arch with lit columns.', 1600, 1200),
  photo('newburyport-polish-wall.jpg', 'The polish wall at Meraki Spa Newburyport: shelves of nail polish along the hallway.', 1200, 1600),
  photo('newburyport-lobby.jpg', 'The lobby at Meraki Spa Newburyport: cream sofas, a Christmas tree and white arches.', 1600, 1067),
];

/**
 * NEWBURYPORT SUITE NUMBER. Confirmed by Meraki on Nov 24, 2026: "Ste 5".
 * Google's Business Profile says "#6" and Meevo says "Suite 6", so both need
 * correcting to match (staging shows that as a note on the location page).
 * Every place that prints the address reads `street` below, so they all match;
 * check:launch fails if a production page prints a different suite.
 *   NEWBURYPORT_SUITE_CONFIRMED = true   the suite prints everywhere, live too.
 *   NEWBURYPORT_SUITE_CONFIRMED = false  production prints "25 Storey Ave" only.
 */
export const NEWBURYPORT_SUITE_CONFIRMED = true;

export const NEWBURYPORT_STREET = '25 Storey Ave';
export const NEWBURYPORT_SUITE = 'Ste 5';
const showSuite = NEWBURYPORT_SUITE_CONFIRMED || import.meta.env.PUBLIC_SITE_ENV !== 'production';

/** The Newburyport street line as this build prints it, e.g. in article copy. */
export const newburyportStreet = showSuite ? `${NEWBURYPORT_STREET} ${NEWBURYPORT_SUITE}` : NEWBURYPORT_STREET;

export interface Holidays {
  /** The days the salon is closed, as a list for a sentence. */
  closed: string;
  /** The short days, as "9:30 AM to 5 PM on …". */
  short: string;
  /** The same days as rules, for the special hours in the schema (src/data/holidayDates.ts). */
  days: HolidayHours[];
}

/**
 * The same at both salons (the owner, Dec 9, 2026). Monday holidays keep the weekday hours, so they are not
 * listed. Recheck in 2028: Christmas Eve falls on a Sunday that year.
 */
const HOLIDAYS: Holidays = {
  closed: 'Thanksgiving, Christmas Day, New Year’s Day and Easter Sunday',
  short: '9:30 AM to 5 PM on Christmas Eve and New Year’s Eve',
  // July 4 and Labor Day were never answered, so they are left out (Dec 14, 2026).
  days: [
    { rule: 'christmas-eve', name: 'Christmas Eve', opens: '09:30', closes: '17:00' },
    { rule: 'new-years-eve', name: 'New Year’s Eve', opens: '09:30', closes: '17:00' },
    { rule: 'christmas-day', name: 'Christmas Day' },
    { rule: 'new-years-day', name: 'New Year’s Day' },
    { rule: 'easter-sunday', name: 'Easter Sunday' },
    { rule: 'thanksgiving', name: 'Thanksgiving' },
  ],
};

// The sentences and the rules must name the same days: the build stops if they drift apart.
for (const d of HOLIDAYS.days) {
  const sentence = d.opens ? HOLIDAYS.short : HOLIDAYS.closed;
  if (!sentence.includes(d.name)) throw new Error(`locations.ts: holiday “${d.name}” is in the schema rules but not in the sentence “${sentence}”.`);
}

/** The line under the hours table. */
export const holidayLine = ({ closed, short }: Holidays) => `Closed on ${closed}. Open ${short}.`;

export interface Location {
  slug: 'lynnfield' | 'newburyport';
  /** The town, as used in headings ("Meraki Spa Lynnfield"). */
  name: string;
  /**
   * The business name exactly as it appears on this salon's Google Business
   * Profile. Visible name, address and phone (NAP) must match the profile
   * character for character, so this is the name the page and schema use.
   */
  gbpName: string;
  /** Neighbouring towns the salon is a short drive from, for the "nearby" copy. Geography only, no claims about guests. */
  nearbyTowns: string[];
  /** Where to park, as a sentence. null until confirmed. Never say free unless Meraki confirms it (Lynnfield: confirmed Nov 30, 2026). */
  parking: string | null;
  /** A detail of the address that still needs Meraki's confirmation, shown as a flag on staging. */
  addressToConfirm?: string;
  street: string;
  city: string;
  region: 'MA';
  postalCode: string;
  phone: string;
  /** From merakispainc.com (Nov 13, 2026). Owner to confirm they are current. */
  hours?: string[];
  /**
   * Holiday closures and short days, shown under the hours table and added to the hours FAQs. No dates, so
   * nothing goes stale. Kept out of the schema: Google takes special hours from the Business Profile.
   */
  holidays?: Holidays;
  summary: string;
  /** Service family slugs not offered here, per the Oct 28, 2026 menu snapshot. */
  unavailableFamilies: string[];
  availabilityNote?: string;
  image: SiteImage;
  /** Real photos of the salon, inside and out. The first is also `image`. */
  photos: SiteImage[];
}

export const locations: Location[] = [
  {
    slug: 'lynnfield',
    name: 'Lynnfield',
    gbpName: 'Meraki Spa',
    nearbyTowns: ['Saugus', 'Danvers', 'Peabody', 'Wakefield', 'Lynn', 'Reading'],
    // The owner, Nov 30, 2026: free for guests. It is NOT the Nova Adventure Park lot (two different lots).
    // Since Dec 19 (the owner) the directions say "next to Nova Adventure Park" as a landmark only: never say or
    // imply guests park at Nova. Never mention Christmas Tree Shops (closed). Accessible spaces are still open.
    parking: 'Parking is free for guests.',
    // Matches the Google Business Profile (Nov 23, 2026): "28 Broadway, Lynnfield, MA 01940", "(781) 502-1994".
    street: '28 Broadway',
    city: 'Lynnfield',
    region: 'MA',
    postalCode: '01940',
    phone: '(781) 502-1994',
    // Hours confirmed for both salons, Monday included (the owner, Nov 30, 2026).
    hours: ['Monday to Friday: 9:30 AM to 7 PM', 'Saturday: 9 AM to 6 PM', 'Sunday: 10 AM to 5 PM'],
    holidays: HOLIDAYS,
    summary: 'The full Meraki menu: nails, lashes, brows, facials, HydraFacials and waxing.',
    unavailableFamilies: ['massage'],
    // Massage returns to Lynnfield in January 2027 (Meraki, Nov 24, 2026); not bookable until then.
    availabilityNote: 'Massage returns here in January 2027.',
    image: lynnfieldPhotos[0],
    photos: lynnfieldPhotos,
  },
  {
    slug: 'newburyport',
    name: 'Newburyport',
    gbpName: 'Meraki Spa',
    nearbyTowns: ['Amesbury', 'Newbury', 'Salisbury', 'West Newbury', 'Seabrook, NH', 'Haverhill'],
    // The owner, Nov 30, 2026; wording from the copywriter, draft 3. Whether it is free, and accessible
    // spaces, are still open: don't say free.
    parking: "We’re in a shopping plaza with plenty of parking.",
    // Meraki confirmed "25 Storey Ave Ste 5" on Nov 24, 2026. The Google Business Profile still says
    // "25 Storey Ave #6" and Meevo "25 Storey Avenue Suite 6": both need updating so the address matches.
    addressToConfirm: 'Meraki confirmed Ste 5 (Nov 24, 2026). The Google Business Profile still says "#6" and Meevo says "Suite 6": update both to Ste 5 so the address matches everywhere Google looks.',
    street: newburyportStreet,
    city: 'Newburyport',
    region: 'MA',
    postalCode: '01950',
    phone: '(978) 255-1179',
    hours: ['Monday to Friday: 9:30 AM to 7 PM', 'Saturday: 9 AM to 6 PM', 'Sunday: 10 AM to 5 PM'],
    holidays: HOLIDAYS,
    summary: 'Nails, lashes, brow tinting and waxing. Facials, HydraFacials and brow lamination are offered at our Lynnfield salon.',
    unavailableFamilies: ['facials', 'hydrafacials', 'massage'],
    availabilityNote: 'Facials and HydraFacials are offered in Lynnfield.',
    image: newburyportPhotos[0],
    photos: newburyportPhotos,
  },
];

export const getLocation = (slug: string) => locations.find((l) => l.slug === slug);
