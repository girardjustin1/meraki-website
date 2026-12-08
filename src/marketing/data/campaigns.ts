/**
 * The three example campaigns. One object per campaign feeds its brief, its
 * landing page and the copy on its creatives, so they cannot drift apart.
 *
 * Built only on facts in src/data and src/v2/data. There are no discounts or
 * promotions here: an offer is a slot for Meraki to fill, never a default.
 * Service and skin copy is draft, to be reviewed by Meraki with the menu.
 */
import type { SiteImage } from '../../data/images';
import { LOOK } from '../../data/look';
import { lookImage, painted } from '../../data/painted';
import { policies, sanitation } from '../../data/policies';
import { site } from '../../data/site';
import type { Faq } from '../../v2/components/sections';
import { giftCardFaqs } from '../../v2/data/faqs';
import { portraits } from '../../v2/data/images';
import { mixedReviews, reviewsFor, reviewsMentioning, type Review } from '../../v2/data/reviews';
import { totalReviewCount, type BookTarget, type LocationSlug } from '../../v2/data/site';
import { optionRow, salon, service, serviceRow, type PriceRow } from './picks';
import { utmBookUrl, utmUrl } from './utm';

const policy = (question: string) => policies.find((p) => p.question === question)?.answer ?? '';
const lynnfield = salon('lynnfield');

export type BenefitIcon = 'price' | 'clock' | 'shield' | 'pin' | 'gift' | 'mail' | 'calendar' | 'heart';

export interface LandingContent {
  /** Small label above the headline. */
  label: string;
  /** The page's h1. Wrap the closing words in *asterisks*. */
  title: string;
  /** One-line promise. */
  lead: string;
  heroLeft: SiteImage;
  heroRight: SiteImage;
  /** A booking deep link, or an outside link such as the gift card shop. */
  primary: { kind: 'book'; target: BookTarget } | { kind: 'link'; label: string; href: string };
  secondary?: { label: string; href: string };
  /** Short facts under the buttons. */
  points: string[];
  benefitsTitle: string;
  /** With a picture on every benefit, the page shows picture cards in place of icons. */
  benefits: { icon: BenefitIcon; title: string; body: string; image?: SiteImage }[];
  menuTitle: string;
  menuLead: string;
  menu: PriceRow[];
  menuNote: string;
  menuLink: { label: string; href: string };
  reviewsTitle: string;
  reviews: Review[];
  /** One salon, or both when left out. */
  location?: LocationSlug;
  locationsTitle: string;
  locationsLead: string;
  faqTitle: string;
  faqs: Faq[];
  closing: string;
}

export interface Campaign {
  slug: string;
  name: string;
  /** The utm_campaign value every creative in this campaign carries. */
  utmCampaign: string;
  objective: string;
  audience: string[];
  keyMessage: string;
  /** Each claim the creatives may make, and where in the data it comes from. */
  proof: { claim: string; source: string }[];
  channels: { channel: string; role: string; creatives: string }[];
  /** Proposed timing. Always for Meraki to confirm. */
  dates: string;
  kpis: string[];
  checklist: { item: string; story: string }[];
  /** Where the creatives send people. */
  destination: { label: string; href: string; note: string };
  /** Tagged links, ready to paste into each channel. */
  links: { channel: string; href: string }[];
  landing: LandingContent;
}

const sharedChecklist = (name: string) => [
  { item: 'Landing page, desktop and mobile', story: `Marketing / Landing pages / ${name}` },
  { item: 'Feed ads, 1080 × 1080 and 1080 × 1350, three layouts', story: 'Marketing / Ads / Feed square, Feed portrait' },
  { item: 'Story and Reel cover, 1080 × 1920', story: 'Marketing / Ads / Story / Reel cover' },
  { item: 'Link ad, 1200 × 628', story: 'Marketing / Ads / Link ad' },
  { item: 'Google Business Profile post, 1200 × 900', story: 'Marketing / Ads / Google Business Profile post' },
];

/* ── Gift cards ────────────────────────────────────────── */

/** Painted pictures only: the photo look has no equivalents, so it keeps the icon cards. */
const giftPicture = (key: string) => (LOOK === 'painted' ? painted(key) : undefined);

const giftCampaign = '2026-holiday-gift-cards';

const giftCards: Campaign = {
  slug: 'gift-cards',
  name: 'Gift cards',
  utmCampaign: giftCampaign,
  objective: 'Sell gift cards online through the holiday gifting weeks, to current guests and to people buying for them.',
  audience: [
    'Current guests buying for family, friends, teachers and colleagues',
    'Partners and family of guests, near Lynnfield and Newburyport, looking for a gift they can send today',
    'Last-minute shoppers: a gift card can be bought online and sent by email',
  ],
  keyMessage: 'A Meraki gift card works for any service at either salon, and you can send one online in minutes.',
  proof: [
    { claim: 'Good for any service on the menu, at either salon', source: 'Home page gift band; src/v2/data/faqs.ts' },
    { claim: 'Bought online and sent by email, in minutes', source: 'Home page gift band; site.giftUrl' },
    { claim: `${totalReviewCount} Google reviews across both salons`, source: 'src/v2/data/reviews.json' },
    { claim: 'Gift card purchases are final, and cannot be used for gratuity', source: 'src/data/policies.ts (Refunds, Gratuity)' },
  ],
  channels: [
    { channel: 'Email', role: 'Tell the guest list first; resend to non-openers in the last week', creatives: 'Gift card promotion email' },
    { channel: 'Instagram and Facebook, paid', role: 'Reach people near both salons who are buying gifts', creatives: 'Portrait capsule and review card, feed and story sizes' },
    { channel: 'Instagram and Facebook, organic', role: 'Weekly reminder through the season', creatives: 'Gift card reminder post, story with link sticker' },
    { channel: 'Google Business Profile', role: 'Catch people searching for either salon', creatives: 'One post per salon, 1200 × 900' },
    { channel: 'In the salons', role: 'Guests at the desk and in the chair', creatives: 'Table card and flyer with QR code' },
  ],
  dates: 'Proposed: Friday, November 20 to Thursday, December 24, 2026. Meraki to confirm.',
  kpis: [
    'Gift card orders and value, from the gift card system',
    'Visits to the gift card page by utm_campaign',
    'Clicks to the online gift card shop, by channel and creative (utm_content)',
    'Email click rate on the gift card button',
  ],
  checklist: [
    ...sharedChecklist('Gift cards'),
    { item: 'Gift card reminder post, 1080 × 1080', story: 'Marketing / Social / Gift card reminder' },
    { item: 'Seasonal gift card post, 1080 × 1350', story: 'Marketing / Social / Gift card · seasonal' },
    { item: 'Gift card email', story: 'Marketing / Email / Gift card promotion' },
    { item: 'Table card and flyer with QR code', story: 'Marketing / Print' },
  ],
  destination: {
    label: 'Gift card landing page',
    href: '/gift-cards/',
    note: 'Use /gift-cards/ until the campaign landing page has a route. The page sends buyers on to the online gift card shop.',
  },
  links: [
    { channel: 'Instagram feed ad', href: utmUrl('/gift-cards/', { source: 'instagram', medium: 'paid-social', campaign: giftCampaign, content: 'feed-1080x1350-portrait-capsule' }) },
    { channel: 'Email button', href: utmUrl('/gift-cards/', { source: 'newsletter', medium: 'email', campaign: giftCampaign, content: 'hero-button' }) },
    { channel: 'Table card QR code', href: utmUrl('/gift-cards/', { source: 'print', medium: 'qr', campaign: giftCampaign, content: 'table-card' }) },
  ],
  landing: {
    label: 'Gift cards',
    title: 'Give the gift of *time off*',
    lead: 'A Meraki gift card works for any service at either salon, and you can send one online in minutes.',
    // Every picture on this page is about the card: receiving it, being offered it, buying it.
    heroLeft: portraits.giftCard,
    heroRight: lookImage(portraits.greySand, 'people/team-gift'),
    primary: { kind: 'link', label: 'Buy a gift card', href: site.giftUrl },
    secondary: { label: 'See the menu', href: '/services/' },
    points: ['Any service on the menu', 'Lynnfield or Newburyport', 'Sent by email'],
    benefitsTitle: 'An easy gift to *get right*',
    benefits: [
      { icon: 'heart', title: 'Theirs to choose', body: 'Good for any service on the menu, from a manicure to a facial.', image: giftPicture('people/gift-opened') },
      { icon: 'pin', title: 'Either salon', body: 'They can use it in Lynnfield or in Newburyport, whichever is closer.', image: giftPicture('people/gift-at-desk') },
      { icon: 'mail', title: 'Sent in minutes', body: 'Buy it online and send it by email. Nothing to wrap, nothing to post.', image: giftPicture('people/gift-by-phone') },
    ],
    menuTitle: 'What a gift card *can cover*',
    menuLead: 'A few ideas from the menu, with today’s prices.',
    menu: [
      serviceRow('signature-manicure'),
      serviceRow('signature-pedicure'),
      optionRow('manicure-pedicure-combinations', 'Express Mani & Pedi', 'A manicure and pedicure in one visit.'),
      serviceRow('elleebana-lash-lift'),
      serviceRow('signature-facial', 'Our classic facial, tailored to your skin. Lynnfield only.'),
      serviceRow('signature-hydrafacial', 'Cleanses, exfoliates, extracts and hydrates. Lynnfield only.'),
    ],
    menuNote: 'Gratuity is not included in service prices, and gift cards cannot be used for it.',
    menuLink: { label: 'See the full menu', href: '/services/' },
    reviewsTitle: 'Why people love *Meraki*',
    reviews: mixedReviews(8),
    locationsTitle: 'Good at *both salons*',
    locationsLead: 'Both salons are open seven days a week, with evening hours on weekdays.',
    faqTitle: 'Gift card *questions*',
    faqs: giftCardFaqs,
    closing: 'A little time off, *ready to send.*',
  },
};

/* ── HydraFacial in Lynnfield ──────────────────────────── */

const hydraCampaign = 'hydrafacial-lynnfield';
const hydraTarget: BookTarget = { location: 'lynnfield', service: 'hydrafacials' };
const signature = service('signature-hydrafacial');
const clarifying = service('clarifying-hydrafacial');
const platinum = service('platinum-hydrafacial');
const boosters = service('hydrafacial-add-ons')
  .options.filter((o) => typeof o.price === 'number' && !o.name.includes('PDF only'))
  .map((o) => `${o.name.replace('HydraFacial ', '')} ($${o.price})`);

const hydrafacial: Campaign = {
  slug: 'hydrafacial-lynnfield',
  name: 'HydraFacial in Lynnfield',
  utmCampaign: hydraCampaign,
  objective: 'Fill HydraFacial appointments in Lynnfield, and make sure people know the treatment is offered there.',
  audience: [
    'Current nail and lash guests in Lynnfield who have not tried a facial',
    'People near Lynnfield searching for a HydraFacial',
    'Newburyport guests willing to travel for a treatment that salon does not offer',
  ],
  keyMessage: 'Three HydraFacial tiers in Lynnfield, each with its price and time up front. Book online in minutes.',
  proof: [
    { claim: `Signature, $${signature.fromPrice}, ${signature.minutes} minutes`, source: 'src/data/services.ts: signature-hydrafacial' },
    { claim: `Clarifying, $${clarifying.fromPrice}, ${clarifying.minutes} minutes`, source: 'src/data/services.ts: clarifying-hydrafacial' },
    { claim: `Platinum, $${platinum.fromPrice}, ${platinum.minutes} minutes`, source: 'src/data/services.ts: platinum-hydrafacial' },
    { claim: 'HydraFacials are offered in Lynnfield only', source: 'src/data/locations.ts: unavailableFamilies' },
    { claim: `${lynnfield.rating.toFixed(1)} from ${lynnfield.reviewCount} Google reviews in Lynnfield`, source: 'src/v2/data/reviews.json' },
  ],
  channels: [
    { channel: 'Instagram and Facebook, paid', role: 'Reach people within driving distance of Lynnfield', creatives: 'Menu price for each tier; portrait capsule for the family' },
    { channel: 'Instagram, organic', role: 'Explain the three tiers', creatives: 'Carousel: HydraFacial tiers; service spotlight' },
    { channel: 'Google Business Profile, Lynnfield', role: 'Show the service and its price on the profile', creatives: 'Menu price post, 1200 × 900' },
    { channel: 'Email', role: 'Introduce HydraFacial to nail and lash guests', creatives: 'Newsletter block with the three price rows' },
    { channel: 'In the Lynnfield salon', role: 'Guests waiting or mid-pedicure', creatives: 'Table card with a QR code to the Lynnfield HydraFacial booking link' },
  ],
  dates: 'Evergreen. Proposed first flight: four weeks from a start date Meraki chooses.',
  kpis: [
    'HydraFacial bookings in Lynnfield, from the booking system',
    'Visits to /book/ with location=lynnfield and service=hydrafacials, by utm_campaign',
    'Cost per booking click on paid placements',
    'Which tier each creative sends people to (utm_content)',
  ],
  checklist: [
    ...sharedChecklist('HydraFacial (Lynnfield)'),
    { item: 'Carousel, four frames', story: 'Marketing / Social / Carousel · HydraFacial tiers' },
    { item: 'Table card with QR code', story: 'Marketing / Print / Table card · HydraFacial, Lynnfield' },
  ],
  destination: {
    label: 'Booking, with Lynnfield and HydraFacials pre-selected',
    href: '/book/?location=lynnfield&service=hydrafacials',
    note: 'The campaign landing page takes over once it has a route. Its buttons use the same deep link.',
  },
  links: [
    { channel: 'Instagram feed ad', href: utmBookUrl(hydraTarget, { source: 'instagram', medium: 'paid-social', campaign: hydraCampaign, content: 'feed-1080x1350-menu-price-platinum' }) },
    { channel: 'Google Business Profile post', href: utmBookUrl(hydraTarget, { source: 'google', medium: 'organic', campaign: hydraCampaign, content: 'gbp-post-menu-price' }) },
    { channel: 'Table card QR code', href: utmBookUrl(hydraTarget, { source: 'print', medium: 'qr', campaign: hydraCampaign, content: 'table-card' }) },
  ],
  landing: {
    label: 'Lynnfield only',
    title: 'Your HydraFacial, *in Lynnfield*',
    lead: 'Choose Signature, Clarifying or Platinum. Every tier lists its price and time, and you can book online in minutes.',
    heroLeft: portraits.hydraGlow,
    heroRight: lookImage(portraits.glow, 'people/team-serum'),
    primary: { kind: 'book', target: hydraTarget },
    secondary: { label: 'Compare the tiers', href: '#menu' },
    points: [`From $${signature.fromPrice}`, `${signature.minutes} or ${platinum.minutes} minutes`, 'Open seven days'],
    benefitsTitle: 'Simple to choose, *simple to book*',
    benefits: [
      { icon: 'price', title: 'Prices up front', body: `Signature is $${signature.fromPrice}, Clarifying $${clarifying.fromPrice} and Platinum $${platinum.fromPrice}. No surprises at the desk.` },
      { icon: 'clock', title: 'Time you can plan around', body: `Signature and Clarifying take ${signature.minutes} minutes. Platinum takes ${platinum.minutes}.` },
      { icon: 'calendar', title: 'Reserved for you', body: 'Your appointment time is yours alone. Book online and choose the day that suits you.' },
    ],
    menuTitle: 'Three tiers of *glow*',
    menuLead: 'All three are offered at Meraki Spa Lynnfield.',
    menu: [serviceRow('signature-hydrafacial'), serviceRow('clarifying-hydrafacial'), serviceRow('platinum-hydrafacial')],
    menuNote: 'Prices are base prices. Gratuity is not included.',
    menuLink: { label: 'About HydraFacials', href: '/services/hydrafacials/' },
    reviewsTitle: 'Why people love *Meraki Lynnfield*',
    reviews: reviewsFor('lynnfield').slice(0, 8),
    location: 'lynnfield',
    locationsTitle: 'Find us *in Lynnfield*',
    locationsLead: 'HydraFacials are offered at our Lynnfield salon, open seven days a week.',
    faqTitle: 'HydraFacial *questions*',
    faqs: [
      {
        question: 'Which HydraFacial should I choose?',
        answer: `${signature.description} ${clarifying.description} ${platinum.description} Tell us about your skin when you book or before your service, and we will tailor it to you.`,
      },
      {
        question: 'How long does it take, and what does it cost?',
        answer: `Signature is $${signature.fromPrice} and takes ${signature.minutes} minutes. Clarifying is $${clarifying.fromPrice} and takes ${clarifying.minutes} minutes. Platinum is $${platinum.fromPrice} and takes ${platinum.minutes} minutes. Gratuity is not included.`,
      },
      {
        question: 'Where are HydraFacials offered?',
        answer: `At Meraki Spa Lynnfield, ${lynnfield.street}, ${lynnfield.city}, ${lynnfield.region} ${lynnfield.postalCode}. Our Newburyport salon offers nails, lash extensions, lash lifts and waxing.`,
      },
      {
        question: 'Can I add to my treatment?',
        answer: `Yes. Add-ons include ${boosters.join(', ')}. Ask your esthetician which suits your skin.`,
      },
    ],
    closing: 'An hour for your skin, *booked in minutes.*',
  },
};

/* ── New guests: nails ─────────────────────────────────── */

const nailsCampaign = 'new-guests-nails';
const nailsTarget: BookTarget = { service: 'nails-and-pedicures' };
const expressMani = service('express-manicure');
const expressPedi = service('express-pedicure');

const nails: Campaign = {
  slug: 'new-guests-nails',
  name: 'New guests: nails',
  utmCampaign: nailsCampaign,
  objective: 'Bring first-time guests to both salons for a manicure or pedicure, by answering what a new guest worries about: price, cleanliness and how to book.',
  audience: [
    'People near Lynnfield and Newburyport looking for a new nail salon',
    'People who have had a poor experience elsewhere and care how tools are cleaned',
    'People who want to see the price and book online without calling',
  ],
  keyMessage: 'Prices up front, tools sterilized for every guest, and online booking at either salon.',
  proof: [
    { claim: `Manicures from $${expressMani.fromPrice}, pedicures from $${expressPedi.fromPrice}`, source: 'src/data/services.ts: express-manicure, express-pedicure' },
    { claim: 'Tools sealed and sterilized in a medical-grade autoclave', source: 'src/data/policies.ts: sanitation' },
    { claim: 'Single-use files, buffers and pedicure liners', source: 'src/data/policies.ts: sanitation' },
    { claim: 'Online booking, with the appointment time reserved for you', source: 'src/data/policies.ts: Reservations' },
    { claim: 'Open seven days, weekday evenings until 7', source: 'src/data/locations.ts: hours' },
  ],
  channels: [
    { channel: 'Instagram and Facebook, paid', role: 'Reach new people near each salon', creatives: 'Menu price for the manicure and pedicure; review card' },
    { channel: 'TikTok', role: 'Reach younger local guests', creatives: 'TikTok cover, menu price layout' },
    { channel: 'Instagram, organic', role: 'Answer first-visit questions', creatives: 'Carousel: three things to know before you book' },
    { channel: 'Google Business Profile, both salons', role: 'People comparing nail salons on Maps', creatives: 'Menu price post per salon' },
  ],
  dates: 'Evergreen. Review the creatives each season.',
  kpis: [
    'First-time nail bookings at each salon, from the booking system',
    'Visits to /book/ with service=nails-and-pedicures, by utm_campaign',
    'Cost per booking click, by salon',
    'Which layout brings the most booking clicks (utm_content)',
  ],
  checklist: [
    ...sharedChecklist('Nails (both salons)'),
    { item: 'TikTok cover, 1080 × 1920', story: 'Marketing / Ads / TikTok cover' },
    { item: 'Carousel, four frames', story: 'Marketing / Social / Carousel · 4 frames' },
  ],
  destination: {
    label: 'Booking, with nails pre-selected',
    href: '/book/?service=nails-and-pedicures',
    note: 'Add location=lynnfield or location=newburyport when an ad runs for one salon only.',
  },
  links: [
    { channel: 'Instagram feed ad', href: utmBookUrl(nailsTarget, { source: 'instagram', medium: 'paid-social', campaign: nailsCampaign, content: 'feed-1080x1080-menu-price-manicure' }) },
    { channel: 'TikTok', href: utmBookUrl(nailsTarget, { source: 'tiktok', medium: 'paid-social', campaign: nailsCampaign, content: 'cover-menu-price' }) },
    {
      channel: 'Google Business Profile post, Newburyport',
      href: utmBookUrl({ ...nailsTarget, location: 'newburyport' }, { source: 'google', medium: 'organic', campaign: nailsCampaign, content: 'gbp-post-newburyport' }),
    },
  ],
  landing: {
    label: 'Lynnfield and Newburyport',
    title: 'Fresh nails, *no surprises*',
    lead: `Manicures from $${expressMani.fromPrice}, pedicures from $${expressPedi.fromPrice}, and tools sterilized for every guest. Book online at either salon.`,
    heroLeft: portraits.nails,
    heroRight: lookImage(portraits.lashes, 'people/team-polish'),
    primary: { kind: 'book', target: nailsTarget },
    secondary: { label: 'See the nail menu', href: '/services/nails-and-pedicures/' },
    points: ['Prices up front', 'Sterilized tools', 'Open seven days'],
    benefitsTitle: 'What to expect *on your first visit*',
    benefits: [
      { icon: 'price', title: 'Prices before you book', body: 'Every service lists its base price and time, so there are no surprises at the desk.' },
      { icon: 'shield', title: 'Clean tools, every guest', body: 'Tools are sealed and sterilized in a medical-grade autoclave. Files, buffers and pedicure liners are single-use.' },
      { icon: 'calendar', title: 'Book online in minutes', body: 'Choose a salon, a service and a time. Your appointment is reserved just for you.' },
    ],
    menuTitle: 'A few places *to start*',
    menuLead: 'From the nail menu at both salons.',
    menu: [
      serviceRow('signature-manicure'),
      optionRow('gel-manicure-pedicure', 'Gel Manicure', 'Gel color that stays glossy for weeks.'),
      serviceRow('dip-powder'),
      serviceRow('signature-pedicure'),
      optionRow('manicure-pedicure-combinations', 'Express Mani & Pedi', 'A quick manicure and pedicure in one visit.'),
      serviceRow('gel-x-full-set'),
    ],
    menuNote: 'Prices are base prices. Gratuity is not included.',
    menuLink: { label: 'See the full nail menu', href: '/services/nails-and-pedicures/' },
    reviewsTitle: 'Why people love *Meraki*',
    reviews: reviewsMentioning(['nail', 'manicure', 'pedicure', 'dip', 'gel'], 8),
    locationsTitle: 'Two salons on the *North Shore*',
    locationsLead: 'Find us in Lynnfield and Newburyport. Both salons are open seven days a week, with evening hours on weekdays.',
    faqTitle: 'First visit *questions*',
    faqs: [
      { question: 'Do I need an appointment?', answer: policy('Reservations') },
      { question: 'How do you clean your tools?', answer: `${sanitation[0]} ${sanitation[2]} ${sanitation[3]}` },
      { question: 'When should I arrive?', answer: policy('Arrivals') },
      { question: 'What if my polish chips?', answer: policy('Nail care after your service') },
    ],
    closing: 'Your first manicure here *is a few taps away.*',
  },
};

export const campaigns = { giftCards, hydrafacial, nails } as const;
export type CampaignKey = keyof typeof campaigns;
