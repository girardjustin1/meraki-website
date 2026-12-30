/**
 * The words of the three rewards page ideas (Dec 30, 2026): one program, free levels and paid membership.
 * Drafts for a mock-up only. Level names, numbers and extras are examples: the owner decides.
 */
import { getService } from '../../../data/services';
import { openFaqs } from './rewards';

/** Prices come from the menu data, so the examples cannot go out of date. */
const menuPrice = (slug: string, name: string) => {
  const price = getService(slug)?.options.find((option) => option.name === name)?.price;
  if (!price) throw new Error(`No menu price for ${name}`);
  return price;
};
export const priceExamples = (
  [
    ['Gel Manicure', 'gel-manicure-pedicure'],
    ['Signature Pedicure', 'signature-pedicure'],
    ['Gel Pedicure', 'gel-manicure-pedicure'],
  ] as const
).map(([name, slug]) => ({ name, price: menuPrice(slug, name) }));
export const priceNote = 'Menu prices, before tip. Points can’t be used on products or gift cards, or with other offers.';

/** The tabs, with the lines as printed on the owner’s flyer. */
export type EarnArt = '5-rebook-next' | '5-gift-card' | '10-rebook-first' | '30-spend' | '50-first-visit' | '50-refer' | '50-birthday' | '50-try-new';
export const earnTabs: { points: number; items: { art: EarnArt; line: string }[] }[] = [
  {
    points: 5,
    items: [
      { art: '5-rebook-next', line: 'Rebook your next appointment' },
      { art: '5-gift-card', line: 'Purchase a gift card' },
    ],
  },
  { points: 10, items: [{ art: '10-rebook-first', line: 'Rebook after your first visit' }] },
  { points: 30, items: [{ art: '30-spend', line: 'Spend $30 or more per transaction' }] },
  {
    points: 50,
    items: [
      { art: '50-first-visit', line: 'Complete your first visit' },
      { art: '50-refer', line: 'Refer a new client' },
      { art: '50-birthday', line: 'Visit during your birthday month' },
      { art: '50-try-new', line: 'Try lashes, massage or a facial for the first time' },
    ],
  },
];
/** What keeps the panel from being published as it is. Shown in the frame, never in the panel. */
export const earnNotReady: [string, string][] = [
  ['Birthday month', 'On hold for now.'],
  ['Massage', 'It can’t be booked yet.'],
  ['Facials', 'Needs “Facials in Lynnfield only.”'],
  ['Gift card', 'Buying one adds no points today.'],
  ['$30 or more', 'Needs “on services”. Does exactly $30 count?'],
  ['Both rebooking lines', 'Only when booked the same day.'],
];

export const one = {
  title: 'A little more to love about *every visit*',
  line: 'Earn points on your services, and get $30 off when you reach 300. There’s nothing to sign up for.',
  link: 'See how it works',
  starts: 'Starts January 1, 2027',
};
export const steps = [
  { title: 'Earn', line: 'Spend $30 or more on services in one transaction and get 30 points.' },
  { title: 'Reach 300', line: 'Bonus points help you get there sooner.' },
  { title: 'Save', line: 'Tell the front desk, and they’ll take $30 off your services.' },
];
export const nailsLine = 'Each nail is 30 points. Fill all ten for $30 off.';
export const start = [
  { title: 'Book', line: 'Book online, or call your salon. If you’ve been here before, use the same email.' },
  { title: 'Come in', line: 'Spend $30 or more on services, and we’ll add your points.' },
  { title: 'See your points', line: 'Ask at the front desk, or log in to online booking with the email we have for you.' },
];
export const pageFaqs = ['How do I check my points?', 'Can I use my points at both salons?', 'Do points expire?', 'What happens to my stamp card?'].map((question) => {
  const faq = openFaqs.find((item) => item.question === question);
  if (!faq) throw new Error(`No question "${question}"`);
  return faq;
});
export const details = [
  'Client Rewards starts January 1, 2027, at both salons.',
  'You earn 30 points for each transaction with $30 or more in services. It’s 30 points whatever the total.',
  'Points are used 300 at a time, for $30 off services.',
  'Points can’t be used on products or gift cards, or with other offers.',
  'Points expire after 18 months without a purchase or a booking.',
  'Facials are offered at our Lynnfield salon only.',
];
/** Every version shares these. */
export const pageNotReady: [string, string][] = [
  ['Seeing points and one balance', 'One more answer is needed.'],
  ['Expiry, what the $30 off covers, stamp cards', 'The wording shows a suggested rule for each.'],
];

/* ── Version 2: free levels ────────────────────────────── */
export const levels = {
  title: 'A little more *each time you move up*',
  line: 'Get $30 off for every 300 points, plus a few extras as you move up. It’s free, and there’s nothing to sign up for.',
  link: 'See the levels',
  steps: [
    { title: 'Start', line: 'Everyone starts at Base Coat.' },
    { title: 'Move up', line: 'Your level is based on the points you earn in a year.' },
    { title: 'Enjoy more', line: 'Each level keeps the extras from the one before.' },
  ],
  cards: [
    {
      name: 'Base Coat',
      from: 'Under 150 points a year',
      line: 'Where everyone starts',
      perks: ['$30 off for every 300 points', 'Your color and nail shape noted for next time', 'The front desk tells you when you’re close to $30 off'],
    },
    {
      name: 'Color',
      from: '150 or more points a year',
      line: 'You’re finding your favorites',
      before: 'Everything in Base Coat, plus',
      perks: ['New seasonal looks by email, 3 days early', 'One extra week to use a seasonal offer', 'A vote on a seasonal color'],
    },
    {
      name: 'Top Coat',
      from: '300 or more points a year',
      line: 'We know your shade by now',
      before: 'Everything in Color, plus',
      perks: ['New seasonal looks a week early', 'Two extra weeks to use a seasonal offer', 'A nail file to take home, once a year', 'A handwritten thank-you card, once a year'],
    },
  ],
  faqs: [
    { question: 'Do levels cost anything?', answer: 'No. They’re part of Client Rewards, which is free.' },
    { question: 'Do I lose my level if I use my points?', answer: 'No. Your level counts the points you earn, not the points you have left.' },
  ],
  movedUp: { title: 'You’ve moved up to Color.', line: 'Thank you for coming back to us. Your points stay as they are, and your new extras start today.' },
};

/* ── Version 3: paid membership, for later ─────────────── */
export const membership = {
  title: 'Membership',
  price: 'Price to be decided',
  cards: [
    { name: 'Hands', art: 'scenes/manicure' },
    { name: 'Hands and Feet', art: 'scenes/pedicure' },
    { name: 'Head to Toe', art: 'scenes/facial' },
  ],
  cardRows: ['Services included each month', 'Savings on other services', 'Client Rewards points'],
  rows: [
    'Price per month',
    'Services included each month',
    'Services you can choose from',
    'Add-ons',
    'Savings on other services',
    'Client Rewards points',
    'Services you don’t use',
    'Which salon',
    'Sharing with a friend',
    'Shortest commitment',
    'Pausing',
    'Canceling',
  ],
};
