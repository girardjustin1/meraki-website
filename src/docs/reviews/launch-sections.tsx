/**
 * Live pieces for the Nov 23 launch-readiness page. Each reads the real config,
 * so the page cannot disagree with what will be deployed:
 *   - the redirect map comes from vercel.json
 *   - the launch settings come from src/config/launch.mjs
 *   - salon name, address and phone come from src/data/locations.ts
 */
import vercel from '../../../vercel.json';
import { AI_CRAWLER_POLICY, CLARITY_ID, GA4_ID, JOURNAL_HOMEPAGE_THREE, JOURNAL_LAUNCH, PRODUCTION_ORIGIN } from '../../config/launch.mjs';
import { allPhotoSlots, STAND_INS_IN_PRODUCTION } from '../../data/realPhotos';
import { NEWBURYPORT_SUITE_CONFIRMED } from '../../data/locations';
import { SERVICE_COPY_FIRST, SERVICE_PAGES_WITHOUT_COPY } from '../../data/servicePageCopy.mjs';
import { BOOK_FLOW, BOOK_INTERSTITIAL, BOOK_INTERSTITIAL_SECONDS, site } from '../../data/site';
import { HOME_GIFT_POSITION, HOME_TILE_ORDER, TILE_FROM_SERVICE } from '../../v2/data/homeSettings';
import { OFFER_ENABLED, firstTimeOffer } from '../../v2/data/offer';
import { locationsV2 } from '../../v2/data/site';

interface Redirect {
  source: string;
  destination: string;
  statusCode?: number;
  permanent?: boolean;
  has?: { type: string; value: string }[];
}

const status = (r: Redirect) => r.statusCode ?? (r.permanent === false ? 307 : 308);

/** Rewrites to api/gone.js, grouped by the first path segment (/forum, /profile, /account). */
const goneWhy: Record<string, string> = {
  forum: 'The old forum has a spam page in Google.',
  profile: 'Wix member profile pages: spam profiles that show up in GA4.',
  account: 'Wix member account pages: spam that shows up in GA4.',
};
const goneGroups = [...new Set((vercel.rewrites as { source: string; destination: string }[]).filter((r) => r.destination === '/api/gone').map((r) => r.source.split('/')[1]))];
const showSource = (source: string) => source.replace(':file(.+\\.pdf)', '*.pdf');

/** Why a rule exists, keyed by its source. */
const why: Record<string, string> = {
  '/:path*': 'merakispainc.com (no www) to www. The Newburyport Google profile links here, and it earns the most clicks.',
  '/nails': 'Old Nails page.',
  '/beauty-1': 'Old Beauty page. Lashes led that page and had the most items; /services/ would also be fair.',
  '/contact': 'Old Contact page: addresses and phones now live on the locations page.',
  '/blog': 'Old blog (one 2020 post).',
  '/blog/:path*': 'Any old blog post.',
  '/post/:path*': 'Wix blog post URLs.',
  '/terms': 'Old Terms page.',
  '/services': 'Same page, now with a trailing slash.',
  '/about': 'Same page, now with a trailing slash.',
  '/sitemap.xml': 'Wix sitemap address, in case it is still submitted in Search Console.',
  '/massage': 'Permanent (301) to the massage page since Nov 24, 2026: Meraki confirmed massage returns to Lynnfield in January 2027.',
  '/review/lynnfield': 'Review shortcut (Nov 24, 2026) for Meevo texts and QR cards: opens Google’s review form for Lynnfield. 302, so the target can change without breaking printed cards. Test on a phone before printing.',
  '/review/newburyport': 'Review shortcut (Nov 24, 2026) for Meevo texts and QR cards: opens Google’s review form for Newburyport. 302, so the target can change without breaking printed cards. Test on a phone before printing.',
  '/_files/ugd/:file(.+\\.pdf)': 'The old Wix menu PDF (and any other PDF Wix hosted). The menu now lives on the services page.',
};

export function RedirectTable() {
  const rules = (vercel.redirects as Redirect[]).filter((r) => !r.source.endsWith('/') || r.source === '/');
  return (
    <table>
      <thead>
        <tr>
          <th>Old URL</th>
          <th>Goes to</th>
          <th>Code</th>
          <th>Why</th>
        </tr>
      </thead>
      <tbody>
        {rules.map((r) => (
          <tr key={`${r.source}${r.has?.[0]?.value ?? ''}`}>
            <td>
              <code>{r.has ? `${r.has[0].value}/…` : showSource(r.source)}</code>
            </td>
            <td>
              <code>{r.destination.replace(':path*', '…')}</code>
            </td>
            <td>{status(r)}</td>
            <td>{why[r.source] ?? ''}</td>
          </tr>
        ))}
        {goneGroups.map((group) => (
          <tr key={group}>
            <td>
              <code>/{group}</code> and everything under it
            </td>
            <td>Nothing: the page is gone</td>
            <td>410</td>
            <td>{goneWhy[group] ?? ''} 410 Gone (api/gone.js) drops it faster than a 404.</td>
          </tr>
        ))}
        <tr>
          <td>
            <code>http://</code> anything
          </td>
          <td>
            <code>https://</code>
          </td>
          <td>308</td>
          <td>Vercel does this for every domain on its own.</td>
        </tr>
      </tbody>
    </table>
  );
}

export function LaunchSettings() {
  const rows: [string, string, string][] = [
    ['SITE_ENV', 'staging (unset)', 'The launch switch. Set SITE_ENV=production in the Vercel project’s Production environment variables only, on launch day. Turns on indexing, GA4 and the real-domain canonicals.'],
    ['PRODUCTION_ORIGIN', PRODUCTION_ORIGIN, 'Canonical, sitemap and share URLs in the production build.'],
    ['GA4_ID', GA4_ID, 'The Wix site’s property, so history continues. Loads on production only.'],
    ['CLARITY_ID', CLARITY_ID || 'empty (placeholder)', 'Microsoft Clarity. Loads on production once set.'],
    ['AI_CRAWLER_POLICY', AI_CRAWLER_POLICY, 'robots.txt rule for AI crawlers. Needs Meraki’s decision; the default is allow.'],
    [
      'JOURNAL_LAUNCH',
      JOURNAL_LAUNCH,
      `hidden (option b, the default): no journal links or article rows; articles build but stay noindex. homepage-three (option a): publish ${JOURNAL_HOMEPAGE_THREE.join(', ')}. live: publish whatever says draft: false.`,
    ],
    [
      'NEWBURYPORT_SUITE_CONFIRMED',
      String(NEWBURYPORT_SUITE_CONFIRMED),
      'src/data/locations.ts. Meraki confirmed "Ste 5" on Nov 24, 2026 (NEWBURYPORT_SUITE). true: the suite prints everywhere, live too. false: production prints "25 Storey Ave" only. check:launch fails if any production page prints a different suite, such as Google\u2019s old "#6".',
    ],
    ['BOOK_INTERSTITIAL', `${BOOK_INTERSTITIAL} (${BOOK_INTERSTITIAL_SECONDS} s)`, 'src/data/site.ts. The screen between a Book link and Meevo. timed: continues on its own after the seconds shown. manual: waits for the guest. off: straight to Meevo.'],
    ['BOOK_FLOW', BOOK_FLOW, 'src/data/site.ts. short: choose a salon, then that salon’s Meevo page. long: type, service, option and review first.'],
    [
      'SERVICE_PAGES_WITHOUT_COPY',
      SERVICE_PAGES_WITHOUT_COPY,
      `src/data/servicePageCopy.mjs. index: every single-service page is indexed, as today. hold: a page with no copy of its own is noindex, out of the sitemap, with its canonical on its family page. ${SERVICE_COPY_FIRST.length} pages need copy first.`,
    ],
    ['TILE_FROM_SERVICE', Object.keys(TILE_FROM_SERVICE).length ? JSON.stringify(TILE_FROM_SERVICE) : 'lowest price', 'src/v2/data/homeSettings.ts. Which service a home tile quotes "from $X" from. Proposal: Nails from the express manicure ($25).'],
    ['HOME_TILE_ORDER', HOME_TILE_ORDER, 'menu: Nails, Lashes, Brows, Facials, HydraFacials, Waxing. value (proposal): Nails, Facials, Waxing, Lashes, HydraFacials, Brows.'],
    ['OFFER_ENABLED', String(OFFER_ENABLED), `src/v2/data/offer.ts. The first-time offer band on the home page and the ${firstTimeOffer.families.join(', ')} pages. Off until Meraki sets the offer; the live site never shows it without a title.`],
    ['HOME_GIFT_POSITION', HOME_GIFT_POSITION, 'after-locations (today) or after-tiles (proposal for a December launch).'],
  ];
  return (
    <table>
      <thead>
        <tr>
          <th>Setting</th>
          <th>Now</th>
          <th>What it does</th>
        </tr>
      </thead>
      <tbody>
        {rows.map(([name, value, note]) => (
          <tr key={name}>
            <td>
              <code>{name}</code>
            </td>
            <td>{value}</td>
            <td>{note}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/** Name, address and phone as the site and schema show them, beside the Google profile. */
export function NapTable() {
  return (
    <table>
      <thead>
        <tr>
          <th>Salon</th>
          <th>Name</th>
          <th>Address</th>
          <th>Phone</th>
          <th>Booking link</th>
        </tr>
      </thead>
      <tbody>
        {locationsV2.map((l) => (
          <tr key={l.slug}>
            <td>
              <a href={l.googleProfileUrl} target="_blank" rel="noopener noreferrer">
                {l.name} on Google
              </a>
            </td>
            <td>{l.gbpName}</td>
            <td>
              {l.street}, {l.city}, {l.region} {l.postalCode}
              {l.addressToConfirm && <em> (Google and Meevo still say #6 / Suite 6: update them)</em>}
            </td>
            <td>{l.phone}</td>
            <td>{site.salonBookingUrls[l.slug] ? 'Salon’s own Meevo link' : 'Placeholder: central Meevo link'}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/** Every slot for a real photo (src/data/realPhotos.ts), what it needs and whether it is filled. */
export function PhotoSlotTable() {
  return (
    <table>
      <thead>
        <tr>
          <th>Slot</th>
          <th>Where</th>
          <th>How many</th>
          <th>What to photograph</th>
          <th>When</th>
          <th>Status</th>
        </tr>
      </thead>
      <tbody>
        {allPhotoSlots.map((slot) => (
          <tr key={slot.id}>
            <td>
              <code>{slot.id}</code>
            </td>
            <td>{slot.page}</td>
            <td>{slot.count}</td>
            <td>{slot.brief}</td>
            <td>{slot.priority}</td>
            <td>{slot.photos.length ? `${slot.photos.length} added` : slot.standIns?.length ? `Empty: ${slot.standIns.length} stand-ins, ${STAND_INS_IN_PRODUCTION ? 'on the live site too' : 'on staging only'}` : 'Empty: hidden in production'}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
