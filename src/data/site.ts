export const site = {
  name: 'Meraki Spa',
  legalName: 'Meraki, Inc.',
  tagline: 'Make it yours.',
  // The owner, Nov 24, 2026: Meraki is mostly a nail salon; "day spa" suggests robes and full-service days, so it is not used.
  description:
    'Nail salon in Lynnfield and Newburyport, MA: manicures, pedicures, gel, lashes, brows and waxing, plus facials and HydraFacials in Lynnfield. Book online.',
  /**
   * Meevo booking when no salon is chosen yet: Meevo's own salon list for the
   * business (tenant 200179), which shows both salons with a Book Here button each.
   * Was https://login.meevo.com/merakispainc/ob until Nov 24, 2026: that link
   * resolves to Meevo's "Central Office" location (201082), so guests landed on a
   * "Welcome to Central Office" sign-in that belongs to neither salon.
   */
  bookingUrl: 'https://na1.meevo.com/CustomerPortal/advanced/location?tenantId=200179',
  /**
   * Each salon's own Meevo booking link. The owner asked that booking go to the salon, not the central office (Nov 15, 2026).
   * Location IDs read from Meevo's salon list for tenant 200179 on Nov 24, 2026 (each opens "Welcome to Meraki Spa <town>"):
   * Lynnfield 201081, Newburyport 200831. 201082 is the Central Office: never link guests there.
   */
  salonBookingUrls: {
    lynnfield: 'https://na1.meevo.com/CustomerPortal/advanced/module-selection?tenantId=200179&locationId=201081' as string | null,
    newburyport: 'https://na1.meevo.com/CustomerPortal/advanced/module-selection?tenantId=200179&locationId=200831' as string | null,
  },
  giftUrl: 'https://na1.meevo.com/EgiftApp/home?tenantId=200179',
  social: {
    instagram: 'https://www.instagram.com/merakispainc/',
    facebook: 'https://www.facebook.com/merakispainc/',
  },
} as const;

/**
 * Length of the /book/ chooser (src/v2/components/BookFlowV2.tsx).
 *   'short'  (the default since Nov 23, 2026) choose a salon, then straight to that salon's Meevo booking.
 *   'long'   type of service, service, option and a review step before Meevo. Only for a salon with its own link.
 * Separate from the links themselves, so adding the salons' Meevo links (Nov 24, 2026) kept the short flow.
 */
export const BOOK_FLOW = 'short' as 'short' | 'long';

/**
 * The screen between a Book link and Meevo (src/v2/components/HandoffDialog.tsx),
 * added Nov 24, 2026: Meevo opens on a bare sign-in box, so guests are told
 * first that it is Meraki's booking system and what they will do there.
 *   'timed'   (default) shows for BOOK_INTERSTITIAL_SECONDS, then continues on its own.
 *             "Continue now" and "Stay on this page" are always there.
 *   'manual'  shows until the guest chooses.
 *   'off'     Book links go straight to Meevo, as before.
 * Without JavaScript, links always go straight to Meevo.
 */
export const BOOK_INTERSTITIAL = 'timed' as 'timed' | 'manual' | 'off';
export const BOOK_INTERSTITIAL_SECONDS = 8;

/** The Meevo link for a salon: its own link once Meraki supplies it, otherwise the central one. */
export const bookingUrlFor = (salon?: 'lynnfield' | 'newburyport' | null) =>
  (salon ? site.salonBookingUrls[salon] : null) ?? site.bookingUrl;

export interface NavItem {
  label: string;
  href: string;
}

export const primaryNav: NavItem[] = [
  { label: 'Services', href: '/services/' },
  { label: 'Lynnfield', href: '/locations/lynnfield/' },
  { label: 'Newburyport', href: '/locations/newburyport/' },
  { label: 'Before you book', href: '/before-you-book/' },
  { label: 'Policies', href: '/policies/' },
  { label: 'Journal', href: '/journal/' },
];
