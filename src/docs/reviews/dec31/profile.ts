/**
 * The customer profile idea (Dec 31, 2026): what it asks, and one made-up client. Placeholder wording, not approved.
 * Every person, handle and account here is invented. Point and coupon amounts are examples: nothing is decided.
 */
export type Shape = 'Square' | 'Round' | 'Oval' | 'Almond';
export type Length = 'Short' | 'Medium' | 'Long';
export type Art = 'french' | 'hearts' | 'flowers' | 'dots';
export interface Nailset {
  shape: Shape;
  length: Length;
  colors: string[];
  art?: Art;
}

export const shapes: Shape[] = ['Square', 'Round', 'Oval', 'Almond'];
export const lengths: Length[] = ['Short', 'Medium', 'Long'];
/** Each polish with its darker half, like the ten nails on the points card. */
export const colors: Record<string, [string, string]> = {
  'Soft pink': ['#fbcfca', '#f3b8b2'],
  'Milky white': ['#f6f1f0', '#e4dcdb'],
  Nude: ['#dfbba6', '#cda18a'],
  Red: ['#c4262e', '#a11b23'],
  Berry: ['#8a2a55', '#6c1c40'],
  Lilac: ['#cdbde6', '#b6a3d6'],
  Teal: ['#2f7e78', '#1f5f5b'],
  Black: ['#2b3034', '#14181b'],
};
export const looks: Record<string, Nailset> = {
  'French tips': { shape: 'Almond', length: 'Medium', colors: ['Soft pink'], art: 'french' },
  'Classic red': { shape: 'Square', length: 'Short', colors: ['Red'] },
  'Tiny hearts': { shape: 'Oval', length: 'Medium', colors: ['Milky white'], art: 'hearts' },
  'Little flowers': { shape: 'Almond', length: 'Medium', colors: ['Lilac'], art: 'flowers' },
  'Deep teal': { shape: 'Almond', length: 'Long', colors: ['Teal'] },
  'Polka dots': { shape: 'Round', length: 'Short', colors: ['Nude'], art: 'dots' },
};
export const services = ['Manicures', 'Pedicures', 'Gel', 'Nail art', 'Lashes', 'Brows', 'Waxing', 'Facials'];
export const towns = ['Lynnfield', 'Peabody', 'Newburyport', 'Amesbury'];
export const founds = ['Google', 'Instagram', 'A friend', 'Walked by', 'Something else'];
export const comings = ['A wedding', 'A vacation', 'A new job', 'A birthday or party', 'Nothing right now'];

export type StepKey = 'you' | 'town' | 'nails' | 'love' | 'social' | 'inspires' | 'story' | 'contact';
export interface Answers {
  name: string;
  email: string;
  mobile: string;
  salon: string;
  town: string;
  shape: Shape | '';
  length: Length | '';
  colors: string[];
  looks: string[];
  services: string[];
  instagram: string;
  facebook: string;
  inspires: string[];
  found: string;
  coming: string[];
  byEmail: boolean;
  byText: boolean;
  /** Finished without giving a detail. It counts, but it's never shown to staff or added to the totals. */
  none: StepKey[];
}
export const blank: Answers = {
  name: '',
  email: '',
  mobile: '',
  salon: '',
  town: '',
  shape: '',
  length: '',
  colors: [],
  looks: [],
  services: [],
  instagram: '',
  facebook: '',
  inspires: [],
  found: '',
  coming: [],
  byEmail: false,
  byText: false,
  none: [],
};
/** Sam again, from the rewards account. The accounts are invented: each has "sample" in its name. */
export const samAnswers: Answers = {
  name: 'Sam',
  email: 'sam@example.com',
  mobile: '(555)\u00a0555-0142',
  salon: 'Lynnfield',
  town: 'Peabody',
  shape: 'Almond',
  length: 'Medium',
  colors: ['Soft pink', 'Red'],
  looks: ['French tips', 'Tiny hearts'],
  services: ['Manicures', 'Nail art', 'Pedicures'],
  instagram: '@sam.sample',
  facebook: '',
  inspires: ['@petalhour.sample', '@tinycanvas.sample'],
  found: 'Instagram',
  coming: ['A wedding'],
  byEmail: true,
  byText: false,
  none: [],
};

export interface ProfileStep {
  key: StepKey;
  title: string;
  line: string;
  why: string;
  points: boolean;
}
export const steps: ProfileStep[] = [
  { key: 'you', title: 'Nice to meet you', line: 'What should we call you?', why: 'So we can greet you by name and show your salon first.', points: true },
  { key: 'town', title: 'Where’s home?', line: 'Just your town or ZIP code.', why: 'So we can see which areas our clients come from.', points: true },
  {
    key: 'nails',
    title: 'Your nails',
    line: 'Pick a shape, a length and colors. The picture changes as you tap.',
    why: 'So your technician can see what you have in mind.',
    points: true,
  },
  {
    key: 'love',
    title: 'What do you love?',
    line: 'Tap the looks and services you like.',
    why: 'So we can suggest services, and your technician can see what you have in mind.',
    points: true,
  },
  { key: 'social', title: 'Are you on Instagram or Facebook?', line: 'Add one, both or neither.', why: 'So we can recognize you when you tag or message us.', points: true },
  {
    key: 'inspires',
    title: 'Whose nails do you love?',
    line: 'Name accounts or creators you like. We can’t see who you follow.',
    why: 'So we can see which styles our clients enjoy.',
    points: true,
  },
  {
    key: 'story',
    title: 'A little about you',
    line: 'How you found us, and what’s coming up.',
    why: 'So we know what brings people in, and can suggest a good time to book.',
    points: true,
  },
  { key: 'contact', title: 'Staying in touch', line: 'Check a box only if you’d like news and offers from us.', why: 'So we send them only to people who say yes.', points: false },
];

/** Examples only. 300 points is $30, so 35 points is worth about $3.50. */
export const each = 5;
export const allPoints = steps.filter((step) => step.points).length * each;
export const coupon = '$5 off';
/** The same size as the other bonuses in Client Rewards, and worth about $5. */
export const bonus = 50;

/** The step holds a detail, so there's something to show. */
export const isDone = (key: StepKey, a: Answers): boolean =>
  ({
    you: Boolean(a.name),
    town: Boolean(a.town),
    nails: Boolean(a.shape || a.length || a.colors.length),
    love: Boolean(a.looks.length || a.services.length),
    social: Boolean(a.instagram || a.facebook),
    inspires: a.inspires.length > 0,
    story: Boolean(a.found || a.coming.length),
    contact: true,
  })[key];
/** Every step can be finished without giving a personal detail. */
export const isFinished = (key: StepKey, a: Answers) => isDone(key, a) || a.none.includes(key);
export const instead: Partial<Record<StepKey, string>> = { town: 'I’d rather not say', social: 'I’d rather not add one', inspires: 'No one comes to mind' };
const counted = steps.filter((step) => step.points);
export const earned = (a: Answers) => counted.filter((step) => isFinished(step.key, a)).length * each;
export const left = (a: Answers) => counted.filter((step) => !isFinished(step.key, a));
/** “Soft pink and red”. Only the first keeps its capital. */
export const list = (items: string[], between = items.length === 2 ? ' and ' : ', ') => items.map((item, i) => (i ? item[0].toLowerCase() + item.slice(1) : item)).join(between);

/** What an empty part of the profile invites. */
export const adds: Record<StepKey, string> = {
  you: 'Add your name',
  town: 'Add your town',
  nails: 'Add your nails',
  love: 'Add looks you love',
  social: 'Add your Instagram or Facebook',
  inspires: 'Add whose nails you love',
  story: 'Add a little about you',
  contact: '',
};
