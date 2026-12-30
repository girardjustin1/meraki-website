import type { Meta, StoryObj } from '@storybook/react-vite';
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { v2Decorator } from '../../docs/components/v2Decorator';
import { site } from '../../data/site';
import { bookStepEvent, eventFor, landingCampaign, rememberCampaign, type BookStep } from '../../lib/analytics';
import { bookHref, bookLink, locationsV2, type BookButtonSource, type BookTarget } from '../data/site';
import { BookButton, Pill } from './ui';

/**
 * The GA4 events the site sends (src/lib/analytics.ts), added Nov 23, 2026.
 * One click listener covers every link, so a new button needs no tracking code:
 * a link to Meevo sends `book_click`, a tel: link sends `phone_click`, and a link to
 * Meevo's gift card shop sends `gift_card_click` (Dec 25, 2026). On site pages
 * a Meevo link first opens the hand-off screen (book_interstitial), and
 * `book_click` follows when the guest leaves for Meevo. Salon and
 * service come from `data-salon` / `data-service` on the link or a parent.
 *
 * The booking chooser (/book/) also sends `book_step` each time one of its steps
 * is shown, so GA4 shows where guests drop off before they reach Meevo.
 *
 * Click a link below to see the event it would send. On the real site (production
 * build only) the same event goes to GA4 property G-DZWX8424F7; on staging it is
 * written to the browser console as "[analytics] …".
 */
const meta = {
  title: 'Components/Site components/Analytics events',
  // Pinned to the old sidebar path, so every link to these stories still works.
  id: 'design-system-site-components-·-nov-15-analytics-events',
  decorators: [v2Decorator],
  parameters: { layout: 'padded' },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const [lynnfield, newburyport] = locationsV2;
const row: CSSProperties = { display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '1rem', marginBottom: '1rem' };
const table: CSSProperties = { width: '100%', borderCollapse: 'collapse', margin: '0.5rem 0 1rem', fontSize: 15 };
const cell: CSSProperties = { padding: '0.5rem 0.75rem', borderTop: '1px solid #d5e3e2', textAlign: 'left', verticalAlign: 'top' };
const stepButton: CSSProperties = { minHeight: 44, padding: '0 1rem', border: '2px solid #12343b', borderRadius: 999, background: 'transparent', color: '#12343b', font: 'inherit', fontWeight: 600, whiteSpace: 'nowrap', cursor: 'pointer' };

/** The book_step views in order, with an example of each. */
const bookSteps: { step: BookStep; when: string; params: { salon?: string; service?: string } }[] = [
  { step: 'salon', when: 'Choose a salon. While a salon has no Meevo link of its own (today: both), its card books straight from here.', params: { service: 'lashes' } },
  { step: 'handoff', when: 'One salon chosen without its own Meevo link, e.g. /book/?location=lynnfield: one Book button to Meevo.', params: { salon: 'lynnfield', service: 'lashes' } },
  { step: 'family', when: 'Type of service. Only once the salon has its own Meevo link.', params: { salon: 'lynnfield' } },
  { step: 'service', when: 'A service within that type. service is the type (family) slug.', params: { salon: 'lynnfield', service: 'lashes' } },
  { step: 'option', when: 'One of the service options, when there are several.', params: { salon: 'lynnfield', service: 'classic-lash-extensions' } },
  { step: 'review', when: 'Summary and hand-off to the salon Meevo link.', params: { salon: 'newburyport', service: 'signature-manicure' } },
];
const gtagLine = (name: string, params: Record<string, string | undefined>) =>
  `gtag('event', '${name}', ${JSON.stringify(Object.fromEntries(Object.entries(params).filter(([, v]) => v)), null, 2)})`;

const log: CSSProperties = { margin: '1.5rem 0 0', padding: '1rem', borderRadius: 12, background: '#12343b', color: '#d8f3f1', font: '13px/1.5 ui-monospace, monospace', minHeight: '4.5em', whiteSpace: 'pre-wrap' };

function EventsDemo() {
  const ref = useRef<HTMLDivElement>(null);
  const [last, setLast] = useState('Click a link to see its event.');
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element).closest('a[href]') as HTMLAnchorElement | null;
      if (!link) return;
      e.preventDefault();
      const event = eventFor(link);
      setLast(event ? gtagLine(event.name, event.params) : 'No event: this link is not a booking, gift card or phone link.');
    };
    el.addEventListener('click', onClick);
    return () => el.removeEventListener('click', onClick);
  }, []);
  return (
    <div ref={ref} style={{ maxWidth: 760 }}>
      <h3 style={{ margin: '0 0 0.75rem' }}>book_click</h3>
      <div style={row} data-salon="newburyport" data-service="gel-x-full-set">
        <Pill href={newburyport.bookingUrl} variant="book">
          Book Gel X in Newburyport
        </Pill>
        <span>salon and service from the booking chooser</span>
      </div>
      <div style={row} data-salon="lynnfield">
        <Pill href={lynnfield.bookingUrl} variant="book">
          Book online in Lynnfield
        </Pill>
        <span>a location page: salon only</span>
      </div>
      <h3 style={{ margin: '1.5rem 0 0.75rem' }}>phone_click</h3>
      <div style={row}>
        <Pill href={lynnfield.tel} variant="outline">
          {lynnfield.phone}
        </Pill>
        <Pill href={newburyport.tel} variant="outline">
          {newburyport.phone}
        </Pill>
        <span>the salon is worked out from the number</span>
      </div>
      <h3 style={{ margin: '1.5rem 0 0.75rem' }}>gift_card_click</h3>
      <div style={row}>
        <Pill href={site.giftUrl} variant="solid" data-gift-button="gift-page-hero">
          Buy a gift card
        </Pill>
        <span>which button, from data-gift-button; never counted as a booking</span>
      </div>
      <h3 style={{ margin: '1.5rem 0 0.75rem' }}>No event</h3>
      <div style={row}>
        <Pill href="/book/?location=lynnfield" variant="outline">
          The booking chooser (/book/)
        </Pill>
        <Pill href="/gift-cards/" variant="outline">
          The gift cards page
        </Pill>
      </div>
      <h3 style={{ margin: '1.5rem 0 0.75rem' }}>book_step</h3>
      <p style={{ margin: '0 0 0.5rem' }}>
        Sent by the booking chooser once each time a step is shown (not a click). Params: <code>step</code>, plus <code>salon</code> and <code>service</code> when
        known. The Meevo click that follows still sends <code>book_click</code>.
      </p>
      <table style={table}>
        <thead>
          <tr>
            <th style={cell}>step</th>
            <th style={cell}>Shown when</th>
            <th style={cell}>Example</th>
          </tr>
        </thead>
        <tbody>
          {bookSteps.map(({ step, when, params }) => (
            <tr key={step}>
              <th scope="row" style={cell}>
                <code>{step}</code>
              </th>
              <td style={cell}>{when}</td>
              <td style={cell}>
                <button type="button" style={stepButton} onClick={() => {
                    const event = bookStepEvent(step, params);
                    setLast(gtagLine(event.name, event.params));
                  }}>
                  Show event<span className="visually-hidden"> for {step}</span>
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <pre style={log} aria-live="polite">
        {last}
      </pre>
    </div>
  );
}

export const Events: Story = { render: () => <EventsDemo /> };

/** Every "Buy a gift card" button on the site, by the name it sends. */
const giftButtons: [string, string][] = [
  ['home-band', 'Home page, gift card band'],
  ['services-band', 'Services page, gift card band'],
  ['service-line', 'Service menu pages and paused services, gift card line near the end'],
  ['service-hero', 'Massage page, top'],
  ['gift-page-hero', 'Gift cards page, top'],
  ['gift-page-steps', 'Gift cards page, under the three steps'],
  ['gift-page-moment', 'Gift cards page, beside the picture of friends'],
];

function GiftCardTaps() {
  const ref = useRef<HTMLDivElement>(null);
  const [last, setLast] = useState('Click a button to see its event.');
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element).closest('a[href]') as HTMLAnchorElement | null;
      const event = link && eventFor(link);
      if (!event) return;
      e.preventDefault();
      setLast(gtagLine(event.name, event.params));
    };
    el.addEventListener('click', onClick);
    return () => el.removeEventListener('click', onClick);
  }, []);
  return (
    <div ref={ref} style={{ maxWidth: 760 }}>
      <table style={table}>
        <thead>
          <tr>
            <th style={cell}>Where, and its source_button</th>
            <th style={cell}>Try it</th>
          </tr>
        </thead>
        <tbody>
          {giftButtons.map(([button, where]) => (
            <tr key={button}>
              <th scope="row" style={cell}>
                {where}
                <br />
                <code style={{ fontWeight: 400 }}>{button}</code>
              </th>
              <td style={cell}>
                <Pill href={site.giftUrl} variant="solid" size="sm" data-gift-button={button}>
                  Buy a gift card
                </Pill>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <pre style={log} aria-live="polite">
        {last}
      </pre>
    </div>
  );
}

/** Dec 25: gift card taps get a count of their own, with the button and the landing campaign. The buttons look and work the same. */
export const GiftCardTapsDec25: Story = { tags: ['in-review'], name: 'Gift card taps · Counted on their own (Dec 25)', render: () => <GiftCardTaps /> };

/** Landing addresses to try: the tagged links in src/marketing/data/utm.ts, and the tags Instagram adds to the bio link by itself. */
const landings = [
  { label: 'Instagram bio', search: '?utm_source=ig&utm_medium=social&utm_content=link_in_bio' },
  { label: 'Google profile, Website button', search: '?utm_source=google&utm_medium=organic&utm_campaign=gbp-website&utm_content=lynnfield' },
  { label: 'Google Ads, gclid only', search: '?gclid=TEST' },
  { label: 'Google Ads, gclid and Final URL suffix', search: '?utm_source=google&utm_medium=cpc&utm_campaign=pedi-q1-newburyport&utm_term=pedicure&gclid=TEST' },
];

function CampaignDemo() {
  const ref = useRef<HTMLDivElement>(null);
  const [landed, setLanded] = useState('No landing yet: pick one above.');
  const [last, setLast] = useState('Land with a tagged address, then click a link.');
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element).closest('a[href]') as HTMLAnchorElement | null;
      if (!link) return;
      e.preventDefault();
      const event = eventFor(link);
      // The same merge track() does for book_click and phone_click.
      if (event) setLast(gtagLine(event.name, { ...event.params, ...landingCampaign() }));
    };
    el.addEventListener('click', onClick);
    return () => el.removeEventListener('click', onClick);
  }, []);
  return (
    <div ref={ref} style={{ maxWidth: 760 }}>
      <h3 style={{ margin: '0 0 0.75rem' }}>1. Land on the site</h3>
      <div style={row}>
        {landings.map((l) => (
          <button key={l.label} type="button" style={stepButton} onClick={() => {
              window.sessionStorage.removeItem('meraki:landing');
              rememberCampaign(l.search);
              setLanded(`${l.search}\n→ remembered for this visit: ${JSON.stringify(landingCampaign())}`);
            }}>
            {l.label}
          </button>
        ))}
      </div>
      <pre style={{ ...log, marginTop: 0 }}>{landed}</pre>
      <h3 style={{ margin: '1.5rem 0 0.75rem' }}>2. Click to book or call, later in the visit</h3>
      <div style={row} data-salon="lynnfield">
        <Pill href={lynnfield.bookingUrl} variant="book">
          Book online in Lynnfield
        </Pill>
        <Pill href={lynnfield.tel} variant="outline">
          {lynnfield.phone}
        </Pill>
      </div>
      <pre style={log} aria-live="polite">
        {last}
      </pre>
    </div>
  );
}

/**
 * Dec 9, 2026. GA4 reads UTM tags and the Google Ads gclid from the address a
 * visit lands on, and keeps them for the session. book_click and phone_click
 * also carry the landing campaign as landing_source, landing_medium and
 * landing_campaign, kept in sessionStorage for the visit, so a Meevo booking
 * can later be matched to its campaign. Nothing is added to Meevo links.
 */
export const CampaignTagsDec9: Story = { name: 'Campaign tags on book and phone clicks (Dec 9)', tags: ['completed'], render: () => <CampaignDemo /> };

/** Sample Book buttons from around the site, before and after Dec 14. Worked out with the site's own bookHref and bookLink, so the table stays true. */
const buttons: { where: string; target: BookTarget; button?: BookButtonSource }[] = [
  { where: 'Lynnfield page, top “Book now”', target: { location: 'lynnfield' }, button: 'location-hero' },
  { where: 'Lynnfield page, a service row (Lashes)', target: { location: 'lynnfield', service: 'lashes' }, button: 'location-service' },
  { where: 'Newburyport page, phone Book bar', target: { location: 'newburyport' }, button: 'mobile-bar' },
  { where: 'Home and /locations/, “Book Newburyport” card', target: { location: 'newburyport' }, button: 'salon-card' },
  { where: 'Facials (Lynnfield only), service card', target: { location: 'lynnfield', service: 'facials' }, button: 'family-card' },
  { where: 'Header, home hero, any page’s generic “Book now”', target: {} },
  { where: 'Nails (both salons), service card', target: { service: 'nails-and-pedicures' } },
];

const destination = (href: string) => {
  const salon = locationsV2.find((l) => l.bookingUrl === href);
  return salon ? `${salon.name}’s Meevo booking` : href;
};

function DeepLinksDemo() {
  const ref = useRef<HTMLDivElement>(null);
  const [last, setLast] = useState('Click a button to see its event.');
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element).closest('a[href]') as HTMLAnchorElement | null;
      if (!link) return;
      e.preventDefault();
      const event = eventFor(link);
      setLast(event ? gtagLine(event.name, event.params) : `No event: ${link.getAttribute('href')} is the booking chooser, on our own site.`);
    };
    el.addEventListener('click', onClick);
    return () => el.removeEventListener('click', onClick);
  }, []);
  return (
    <div ref={ref} style={{ maxWidth: 860 }}>
      <h3 style={{ margin: '0 0 0.5rem' }}>Where each button goes</h3>
      <table style={table}>
        <thead>
          <tr>
            <th style={cell}>Button</th>
            <th style={cell}>Before Dec 14</th>
            <th style={cell}>Now</th>
            <th style={cell}>source_button</th>
          </tr>
        </thead>
        <tbody>
          {buttons.map(({ where, target, button }) => {
            const now = bookLink(target, button);
            return (
              <tr key={where}>
                <th scope="row" style={{ ...cell, fontWeight: 400 }}>
                  {where}
                </th>
                <td style={cell}>
                  <code>{bookHref(target)}</code>
                </td>
                <td style={cell}>{now.direct ? <strong>{destination(now.href)}</strong> : <code>{now.href}</code>} {now.direct ? '' : '(unchanged)'}</td>
                <td style={cell}>{now.direct ? <code>{button}</code> : '–'}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
      <h3 style={{ margin: '1.5rem 0 0.75rem' }}>Try them</h3>
      <div style={row}>
        <BookButton location="lynnfield" button="location-hero" />
        <BookButton location="newburyport" label="Book Newburyport" button="salon-card" />
        <BookButton />
      </div>
      <pre style={log} aria-live="polite">
        {last}
      </pre>
    </div>
  );
}

/**
 * Dec 14, 2026. The share of visits that tap Book fell from about 52% to 45% once every
 * Book button went to the /book/ chooser first, although about 9 in 10 guests who reach
 * /book/ go on to Meevo. Book buttons tied to one salon now go straight to that salon's
 * Meevo booking (still through the hand-off screen); generic ones still go to /book/.
 * book_click and book_interstitial carry source_button, so the report can tell them apart.
 * Switch: BOOK_DEEP_LINKS in src/v2/data/site.ts.
 */
export const DeepLinksDec14: Story = { name: 'Book buttons straight to the salon (Dec 14)', tags: ['completed'], render: () => <DeepLinksDemo /> };
