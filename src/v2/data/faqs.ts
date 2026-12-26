/**
 * Questions for the FAQ hub, the gift card page and "Before you book".
 *
 * Every answer restates something already in the data: `policies.ts` (booking,
 * lateness, payment, gratuity, refunds, nail care, health), `locations.ts`
 * (addresses, phones, hours, what each salon offers) and `site.ts`. Nothing
 * here adds a policy. Answers are plain text because the same strings feed
 * FAQPage structured data.
 *
 * Draft for Meraki to review along with the policies themselves.
 * Service questions (how long gel lasts, lash aftercare) stay on service pages.
 */
import { locations } from '../../data/locations';
import { serviceRecords } from '../../data/services.generated';
import type { Faq } from '../components/sections';

const [lynnfield, newburyport] = locations;
const email = 'info@merakispainc.com';

const address = (l: (typeof locations)[number]) => `${l.street}, ${l.city}, ${l.region} ${l.postalCode}`;
const phones = `Lynnfield at ${lynnfield.phone} or Newburyport at ${newburyport.phone}`;

/** "Monday to Friday: 9:30 AM to 7 PM" → "Monday to Friday 9:30 AM to 7 PM", joined into a sentence. */
const hoursLine = (hours: string[] = []) => hours.map((h) => h.replace(':', '').replace('&', 'and')).join(', ');
const sameHours = lynnfield.hours?.join() === newburyport.hours?.join();
// Holiday days from the shared field in locations.ts, so this answer, the location pages and their schema agree (Dec 9, 2026).
const sameHolidays = JSON.stringify(lynnfield.holidays) === JSON.stringify(newburyport.holidays);
const holidays = sameHolidays ? lynnfield.holidays : undefined;
const hoursAnswer = sameHours
  ? `Both salons keep the same hours: ${hoursLine(lynnfield.hours)}.${holidays ? ` Both close on ${holidays.closed}, and are open ${holidays.short}.` : ''}`
  : `Lynnfield: ${hoursLine(lynnfield.hours)}. Newburyport: ${hoursLine(newburyport.hours)}.`;

// Price answers (copy FAQ_PRICES_DEC14 v1.1, SEO cleared Dec 14, 2026). Every price is read from the
// service data the menu pages use, so these answers can't drift from the menu. A missing price stops the build.
const price = (slug: string, option?: string | RegExp): number => {
  const options = serviceRecords.find((r) => r.slug === slug)?.options ?? [];
  const o = option === undefined ? options[0] : options.find((x) => (typeof option === 'string' ? x.name === option : option.test(x.name)));
  if (typeof o?.price !== 'number') throw new Error(`faqs.ts: no price for ${slug}${option ? ` (${option})` : ''} in services.generated.ts`);
  return o.price;
};
const usd = (n: number) => `$${n}`;

const pedicure = {
  express: price('express-pedicure'),
  signature: price('signature-pedicure'),
  gel: price('gel-manicure-pedicure', 'Gel Pedicure'),
  seasonal: price('seasonal-spa-pedicure'),
};
// The answer says pedicures “start at” the Express Pedicure price: stop the build rather than print a wrong “start at”.
if (Object.values(pedicure).some((p) => p < pedicure.express)) {
  throw new Error('faqs.ts: the Express Pedicure is no longer the lowest-priced pedicure; reword “How much is a pedicure?”');
}
const gel = { manicure: price('gel-manicure-pedicure', 'Gel Manicure'), application: price('gel-application-on-nails') };
const lashSlugs = ['classic-lash-extensions', 'light-volume-lash-extensions', 'russian-volume-lash-extensions'];
const lashRefills = lashSlugs.flatMap((slug) =>
  (serviceRecords.find((r) => r.slug === slug)?.options ?? []).filter((o) => /\brefill\b/i.test(o.name) && typeof o.price === 'number').map((o) => o.price as number),
);
if (!lashRefills.length) throw new Error('faqs.ts: no lash refill price in services.generated.ts');
const lash = {
  classic: price('classic-lash-extensions', /full set/i),
  light: price('light-volume-lash-extensions', /full set/i),
  russian: price('russian-volume-lash-extensions', /full set/i),
  // The lowest refill across the three sets.
  refill: Math.min(...lashRefills),
};

export interface FaqCategory {
  /** Anchor id on the hub page. */
  id: string;
  label: string;
  intro: string;
  items: Faq[];
  /** Where the full detail lives. */
  more?: { label: string; href: string };
}

/** Known gift card facts. Shared by the hub and the gift card page. */
export const giftCardFaqs: Faq[] = [
  {
    question: 'Where can a Meraki gift card be used?',
    answer: 'A Meraki gift card works for any service on the menu, at either salon. Facials and HydraFacials are offered in Lynnfield, so a gift card for those is used there.',
  },
  {
    question: 'How do I buy a gift card?',
    answer: 'Gift cards are sold online. Open the gift card page, follow the steps and you can send one in minutes.',
  },
  {
    question: 'Can a gift card be used for gratuity?',
    answer: 'No. Gratuity is not included in service prices and gift cards cannot be used for it. We accept gratuity in cash, Venmo or personal check.',
  },
  {
    question: 'Can I return or refund a gift card?',
    answer: 'Gift card purchases are final, as are all services and sales.',
  },
];

/**
 * Questions guests will ask that the data cannot answer yet. Shown on the gift
 * card page with a neutral "call us" answer and left out of structured data.
 */
export const giftCardPendingFaqs: Faq[] = [
  // TODO(client): do gift cards expire, and are there any fees? Supply the terms.
  { question: 'Do gift cards expire?', answer: `Please ask us before you buy. Call ${phones} and we will confirm the terms.` },
  // TODO(client): how a guest checks a balance (online link, phone, in person).
  { question: 'How do I check a gift card balance?', answer: `Call ${phones} with your gift card details and we will help.` },
  // TODO(client): are physical gift cards sold in the salons, and can they be mailed?
  { question: 'Can I buy a physical gift card?', answer: `Gift cards are sold online. To ask about picking one up in person, call ${phones}.` },
];
// TODO(client): gift card amounts on offer, and whether the online card arrives by email, text or both.

/** The three questions carried over from the Nov 13 "Before you book" page, unchanged. */
export const beforeYouBookFaqs: Faq[] = [
  {
    question: 'What does the base price include?',
    answer: 'The base price covers the service as listed. Nail art, removals, upgrades and add-ons are priced separately and confirmed before your provider starts.',
  },
  {
    question: 'Which services are offered at each location?',
    answer: 'Nails, lash extensions, lash lifts, brow and lash tinting, and waxing are listed at both locations. Facials, HydraFacials and brow lamination are offered in Lynnfield. Massage returns to Lynnfield in January 2027.',
  },
  {
    question: 'How early should I arrive?',
    answer: 'Please arrive at least 15 minutes early to check in and choose your polish or dip color. There is a 10-minute grace period; see the spa policies for details.',
  },
];

export const faqCategories: FaqCategory[] = [
  {
    id: 'booking',
    label: 'Booking',
    intro: 'Making, changing and keeping an appointment.',
    more: { label: 'Before you book', href: '/before-you-book/' },
    items: [
      {
        question: 'How do I book an appointment?',
        answer: `Book online at any time: choose your salon and your service, then pick a time that suits you. If you would rather talk it through, call ${phones}.`,
      },
      {
        question: 'Do I need a credit card to book?',
        answer: 'Yes. A credit card is required to hold your booking. In return, your appointment time is reserved just for you.',
      },
      {
        question: 'How far ahead should I book?',
        answer: 'As early as you can. Spots fill quickly, so we recommend booking ahead.',
      },
      // Walk-ins and groups: the owner's Dec 14 answers, approved Dec 15, 2026, word for word.
      {
        question: 'Do you take walk-ins?',
        answer: 'Yes, walk-ins are welcome at both our Lynnfield and Newburyport salons. Spots fill quickly, so if you have a day and time in mind, we recommend [booking online](/book/) ahead.',
      },
      {
        question: 'Do you take group bookings?',
        answer:
          'Yes. There is no deposit for a group booking. If plans change, please give us at least 12 hours’ notice to cancel. Otherwise we charge 50% of the price of the canceled services, or of the whole party’s services if everyone cancels.',
      },
      {
        question: 'How do I change or cancel my appointment?',
        answer: `Call, text or email ${email} as early as you can. Late changes mean a guest on our waiting list misses that time, so the more notice the better.`,
      },
      {
        question: 'What happens if I am running late?',
        answer:
          'Please call the salon. There is a 10-minute grace period. After that, your appointment still ends at its scheduled time and the full service is charged. If we cannot fit your appointment in, we will ask you to reschedule, and a 50% cancellation fee applies.',
      },
    ],
  },
  {
    id: 'your-visit',
    label: 'Your visit',
    intro: 'What to expect from the moment you walk in.',
    more: { label: 'Before you book', href: '/before-you-book/' },
    items: [
      {
        question: 'How early should I arrive for my appointment?',
        answer: 'At least 15 minutes early. That leaves time to check in, use the restroom and choose from our polish and dip powder colors, so your service can start on time.',
      },
      {
        question: 'What should I tell you before my service?',
        answer:
          'When you book, or before your service starts, tell us if you are pregnant or have any health conditions, ingrown toenails, allergies, injuries or other needs. It lets us tailor the service to you.',
      },
      {
        question: 'What if I am not feeling well?',
        answer:
          'Please reschedule. If you have a cold, fever, the flu or the first symptoms of an illness, wait until you have been well for at least a week. This protects you, our team and other guests.',
      },
      {
        question: 'How do you keep tools clean?',
        answer:
          'Tools are individually packaged, sealed and sterilized in a medical-grade autoclave. Files, buffers, pumice bars and wooden sticks are single-use, and every pedicure uses a disposable liner.',
      },
      {
        question: 'How do you clean the pedicure basins?',
        answer: 'Every pedicure uses a fresh, single-use liner in the basin, and we spray disinfectant between guests.',
      },
      {
        question: 'Do you double-dip wax?',
        answer: 'No. Our waxing is no-double-dip: an applicator that has touched your skin never goes back into the wax.',
      },
      {
        question: 'Can I use my phone in the salon?',
        answer: 'To keep the spa calm for everyone, please use quiet voices, avoid phone calls and set your phone to silent or vibrate before you come in.',
      },
      {
        question: 'Should I leave my jewelry at home?',
        answer: 'Yes, please leave jewelry and other valuables at home. Meraki Spa is not responsible for damaged, lost or stolen personal items, so check you have everything before you leave.',
      },
    ],
  },
  {
    id: 'pricing-payment',
    label: 'Pricing & payment',
    intro: 'What things cost and how to pay.',
    more: { label: 'See the menu and prices', href: '/services/' },
    items: [
      {
        question: 'Where can I see your prices?',
        answer: 'On the services menu. Every service lists its base price and its time, so you know both before you book.',
      },
      {
        question: 'How much is a pedicure?',
        answer: `Pedicures at Meraki Spa start at ${usd(pedicure.express)} for an Express Pedicure. A Signature Pedicure is ${usd(pedicure.signature)}, a Gel Pedicure is ${usd(pedicure.gel)} and a Seasonal Spa Pedicure is ${usd(pedicure.seasonal)}. See the [pedicure menu](/services/nails-and-pedicures/#pedicures) for times; the Gel Pedicure is listed with [gel manicures and pedicures](/services/gel-manicure-pedicure/).`,
      },
      {
        question: 'How much is a gel manicure?',
        answer: `A Gel Manicure is ${usd(gel.manicure)}: a full manicure with a soak, cuticle care, shaping, a hot towel and a massage, finished in gel polish. For gel color without the manicure, a Gel Application On Nails is ${usd(gel.application)}. Both are on the [gel menu](/services/nails-and-pedicures/#gel).`,
      },
      {
        question: 'How much is a lash set?',
        answer: `A full set of lash extensions starts at ${usd(lash.classic)} for a Classic Lash Set. A Light Volume Set is ${usd(lash.light)} and a Russian Volume Set is ${usd(lash.russian)}, and refills start at ${usd(lash.refill)}. See the times and refill prices on the [lash menu](/services/lashes/#menu).`,
      },
      {
        question: 'What does the base price include?',
        answer: 'The base price covers the service as listed. Nail art, removals, upgrades and add-ons are priced separately, and your provider confirms them with you before starting.',
      },
      {
        question: 'Which payment methods do you accept?',
        answer: 'Cash, credit and debit cards (Visa, Mastercard, American Express and Discover), Apple Pay and valid Meraki gift certificates. We do not accept personal checks for services.',
      },
      {
        question: 'Is gratuity included in the price?',
        answer: 'No. Gratuity is not included in service prices. We accept gratuity in cash, Venmo or personal check. Gift certificates cannot be used for gratuity.',
      },
      {
        question: 'Do you offer refunds?',
        answer: 'All services, sales and gift card purchases are final. Unused retail items in their original packaging can be refunded with a receipt within 14 days of purchase.',
      },
    ],
  },
  {
    id: 'gift-cards',
    label: 'Gift cards',
    intro: 'Buying one and using one.',
    more: { label: 'How gift cards work', href: '/gift-cards/' },
    items: giftCardFaqs,
  },
  {
    id: 'policies',
    label: 'Policies',
    intro: 'The short version. The policies page has the rest.',
    more: { label: 'Read all spa policies', href: '/policies/' },
    items: [
      {
        question: 'What is your cancellation and no-show policy?',
        answer:
          'We understand plans change. Cancellations with less than 12 hours notice and no-shows may be charged 50% of the service. Guests with three no-shows are taken as walk-ins only.',
      },
      {
        question: 'What if my nails chip after my appointment?',
        answer: `Contact us by phone, text or email (${email}) with a photo. We touch up the affected nails at no charge within the window for your service: regular polish the same day, gel polish and Dazzle Dry within 3 days, and nail enhancements within 5 days. After that, repairs are charged at the menu price.`,
      },
      {
        question: 'Are there health reasons you might not be able to treat me?',
        answer:
          'Yes. By state law we must refuse service to anyone who appears to have a communicable foot, hand or skin condition, or inflamed, infected, broken or swollen skin or nail tissue, an open wound or an ingrown toenail in the area being treated, unless you bring written authorization from a licensed physician.',
      },
      {
        question: 'Can I bring my pet?',
        answer: 'We love animals, but out of respect for guests and staff with allergies no animals are allowed in the spa. Service animals are welcome.',
      },
    ],
  },
  {
    id: 'locations',
    label: 'Locations',
    intro: 'Where we are, when we are open and what each salon offers.',
    more: { label: 'Locations and hours', href: '/locations/' },
    items: [
      {
        question: 'Where are the Meraki Spa salons?',
        answer: `We have two salons on the North Shore of Massachusetts. Meraki Spa Lynnfield is at ${address(lynnfield)}. Meraki Spa Newburyport is at ${address(newburyport)}.`,
      },
      {
        question: 'What are your opening hours?',
        answer: hoursAnswer,
      },
      {
        question: 'Do both salons offer the same services?',
        answer: 'Not quite. Nails, lash extensions, lash lifts, brow and lash tinting, and waxing, brow waxing included, are offered at both salons. Facials, HydraFacials and brow lamination are in Lynnfield.',
      },
      {
        question: 'Do you offer massage?',
        answer: 'Not at the moment. Call either salon if you would like to hear when massage is back on the menu.',
      },
      {
        // The name is often misspelled ("maraki", "merika") and shared with Cisco Meraki, so this answers both in plain words.
        question: 'Is Meraki Spa the same as Meraki Nails in Newburyport?',
        answer: `Yes. People often call us Meraki Nails, and you may also see the name spelled Maraki or Merika. It is all the same salon: Meraki Spa, a nail salon and spa with locations in Lynnfield (${address(lynnfield)}) and Newburyport (${address(newburyport)}). We are not connected to Cisco Meraki, the networking company.`,
      },
      {
        question: 'How do I contact a salon?',
        answer: `Call ${phones}. You can also email ${email}.`,
      },
    ],
  },
];

/** Every hub question in page order, for FAQPage structured data. */
export const allFaqs: Faq[] = faqCategories.flatMap((c) => c.items);
