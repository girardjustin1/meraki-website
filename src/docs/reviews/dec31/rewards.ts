/**
 * Client Rewards, from the owner's flyer (starting January 1, 2027) and the way the booking system has it set up,
 * in the draft wording of Dec 30. Draft: the wording is not approved. Massage is left out of the list because it
 * cannot be booked yet, and birthday points are on hold for now. `check` marks a rule that still needs an answer, so every mock-up highlights it.
 */
export const program = {
  name: 'Client Rewards',
  line: 'A little more to love about every visit',
  accented: 'A little more to love about *every visit*',
  deal: '300 points = $30 off',
  starts: 'Starts January 1, 2027',
  goal: 300,
  perVisit: 30,
};

export interface Way {
  points: number;
  label: string;
  check?: boolean;
}

export const everyVisit: Way = { points: 30, label: 'Each time you spend $30 or more on services in one transaction' };
export const bonuses = {
  first: { points: 50, label: 'Completing your first visit' },
  friend: { points: 50, label: 'Referring a new client' },
  tryNew: { points: 50, label: 'Trying lashes or a facial for the first time' },
  rebookFirst: { points: 10, label: 'Rebooking after your first visit' },
  rebook: { points: 5, label: 'Rebooking your next appointment' },
  gift: { points: 5, label: 'Buying a gift card', check: true },
} satisfies Record<string, Way>;

export const notes: { about: string; text: string }[] = [
  { about: 'Rebooking:', text: 'book your next visit on the day of your appointment. We add the points after that next visit.' },
  { about: 'Referrals:', text: 'if a friend sent you, tell us their name before you check out on your first visit.' },
  { about: 'Facials', text: 'are offered at our Lynnfield salon only. Massage will count too, once it returns to Lynnfield.' },
];

export const howToUse: { title: string; text: string; check?: boolean }[] = [
  { title: 'Earn as you go.', text: 'You get 30 points each time you spend $30 or more on services in one transaction.' },
  { title: 'See your points.', text: 'Ask at the front desk, or log in to [online booking](/book/) with the email we have for you.', check: true },
  { title: 'Reach 300 and get $30 off.', text: 'Tell the front desk you’d like to use your points, and they’ll take $30 off your services.' },
];

export const strip = {
  before: 'Client Rewards starts January 1. 300 points gets you $30 off.',
  after: 'Client Rewards: 300 points gets you $30 off.',
  booking: 'Spend $30 or more on services and earn 30 points.',
  link: 'See how it works',
};

export const rewardsFaqs = [
  {
    question: 'How do I earn points at Meraki Spa?',
    answer:
      'You earn 30 points each time you spend $30 or more on services in one transaction, whatever the total. You can also earn bonus points, such as 50 for completing your first visit and 50 for referring a new client.',
  },
  {
    question: 'How many points do I need for $30 off?',
    answer: '300 points. Ten transactions of $30 or more on services will get you there, and bonus points will get you there sooner.',
  },
];
/** These five depend on answers that are still open. */
export const openFaqs = [
  {
    question: 'Can I use my points at both salons?',
    answer: 'Yes. You have one balance, and it works at both our Lynnfield and Newburyport salons. There’s nothing to sign up for.',
  },
  {
    question: 'How do I check my points?',
    answer:
      'Ask at the front desk, or log in to [online booking](/book/) with the email we have for you. A different email starts a new profile, and your points won’t show there.',
  },
  { question: 'Do points expire?', answer: 'Points expire after 18 months without activity. A purchase or a booking counts as activity.' },
  { question: 'What can I use my $30 off on?', answer: 'Services at either salon. It can’t be used on products or gift cards, or combined with another offer.' },
  { question: 'What happens to my stamp card?', answer: 'Bring it to the front desk, and we’ll add 30 points for each stamp.' },
];

/** One made-up client, the same in every mock-up: 210 points, seven nails. Uses only the rules that are settled. */
export const example = 210;
export const exampleSteps = [
  { what: 'First visit', adds: ['30 for the visit', '50 for completing your first visit'], total: 80 },
  { what: 'A friend they sent has a first visit', adds: ['50 for referring a new client'], total: 130 },
  { what: 'Second visit, with lashes for the first time', adds: ['30 for the visit', '50 for trying lashes'], total: 210 },
];

export const launchEmail = {
  subject: 'New at Meraki Spa: points on your visits',
  preview: '300 points gets you $30 off.',
  body: [
    'From January 1, you’ll earn points when you visit us. Spend $30 or more on services in one transaction and you get 30 points. When you reach 300, you get $30 off.',
    'You can earn bonus points too, such as 50 for referring a new client.',
    'There’s nothing to sign up for. To see your points, log in to [online booking](/book/) with the email we have for you, or ask at the front desk.',
  ],
  button: 'See all the ways to earn',
};
export const reminderLine = { text: 'You can earn points at this visit. Log in to [online booking](/book/) to see your points, or', link: 'read about Client Rewards' };

export const texts = {
  Lynnfield: 'Meraki Spa Lynnfield: Client Rewards is here. 300 points = $30 off. Log in when you book to see your points. merakispainc.com/rewards/ Reply STOP to opt out.',
  Newburyport: 'Meraki Spa Newburyport: Client Rewards is here. 300 points = $30 off. Log in when you book to see your points. merakispainc.com/rewards/ Reply STOP to opt out.',
};

export const caption = `Client Rewards starts January 1. A little more to love about every visit.

Spend $30 or more on services in one transaction and you’ll earn 30 points. Reach 300 and you get $30 off.

You can earn bonus points too:
50 for completing your first visit
50 for referring a new client
50 for trying lashes or a facial for the first time (facials are in Lynnfield only)

There’s nothing to sign up for. Both salons are closed New Year’s Day and open again Saturday, January 2.

#MerakiSpa #LynnfieldMA #NewburyportMA #NorthShoreMA`;

/** Under the big panel. The counter card and flyer add "Facials in Lynnfield only." */
export const smallPrint =
  'Points are used 300 at a time for $30 off services. Not valid on products or gift cards, or with other offers. Points expire after 18 months without activity.';

/** The rules that still need an answer before anything goes out. Neutral wording: this library is public. */
export const openRules = [
  ['$30 or more', 'Does exactly $30 earn points? The booking system is set to “over $30”.'],
  ['Buying a gift card', 'Nothing is added for this today. Set it up, or take the line out?'],
  ['Expiry, what the $30 off covers, old stamp cards', 'The wording shows a suggested rule for each.'],
];
