import { locations } from '../../../data/locations';
import type { SiteImage } from '../../../data/images';
import { wording, type Words } from './wording';

/**
 * The content calendar for January and February 2027. A plan: nothing here is posted, and the owner has not approved
 * any of the wording. The words are in wording.ts. To move a post along, set `status`.
 */

export type Channel = 'google' | 'social' | 'nextdoor' | 'journal' | 'apple';
export type Salon = 'lynnfield' | 'newburyport' | 'both';
export type Status = 'drafted' | 'with-seo' | 'waiting' | 'approved' | 'posted';

export const channelNames: Record<Channel, string> = { google: 'Google', social: 'Instagram + Facebook', nextdoor: 'Nextdoor', journal: 'Journal', apple: 'Apple Maps' };
export const salonNames: Record<Salon, string> = { lynnfield: 'Lynnfield', newburyport: 'Newburyport', both: 'Both salons' };
export const statuses: { key: Status; name: string; means: string }[] = [
  { key: 'drafted', name: 'Drafted', means: 'On the plan. The wording is still to come.' },
  { key: 'with-seo', name: 'With SEO', means: 'The wording is being checked for search.' },
  { key: 'waiting', name: 'Waiting for the owner', means: 'Checked for search. The wording is a draft until the owner OKs it.' },
  { key: 'approved', name: 'Approved', means: 'The owner OK’d the wording and Justin said yes.' },
  { key: 'posted', name: 'Posted', means: 'It’s up.' },
];

/** Each Instagram post is reused on Facebook, so one entry answers to both filters. */
export const channelFilters = [
  { key: 'all', label: 'All', channels: ['google', 'social', 'nextdoor', 'journal', 'apple'] },
  { key: 'google', label: 'Google', channels: ['google'] },
  { key: 'instagram', label: 'Instagram', channels: ['social'] },
  { key: 'facebook', label: 'Facebook', channels: ['social'] },
  { key: 'nextdoor', label: 'Nextdoor', channels: ['nextdoor'] },
  { key: 'journal', label: 'Journal', channels: ['journal'] },
  { key: 'apple', label: 'Apple Maps', channels: ['apple'] },
  { key: 'yelp', label: 'Yelp', channels: [] },
  { key: 'promotions', label: 'Promotions', channels: [] },
] satisfies { key: string; label: string; channels: Channel[] }[];
export const salonFilters: { key: 'all' | 'lynnfield' | 'newburyport'; label: string }[] = [
  { key: 'all', label: 'All salons' },
  { key: 'lynnfield', label: 'Lynnfield' },
  { key: 'newburyport', label: 'Newburyport' },
];

export interface Post extends Partial<Words> {
  /** YYYY-MM-DD. */
  date: string;
  channel: Channel;
  salon: Salon;
  topic: string;
  format: string;
  button?: string;
  /** What still has to happen, or has been done, to the wording. */
  checks?: string[];
  /** What the picture shows. With `image`, it is a real salon photo that is already on the website. */
  photo: string;
  image?: SiteImage;
  /** A new photo that would suit the post more than `image`. */
  better?: string;
  /** Where a missing photo is taken. */
  photoAt?: Salon;
  /** Nextdoor notes and articles belong to a week, not a day. */
  when?: string;
  status: Status;
}

const photoNamed = (file: string) => {
  const found = locations.flatMap((l) => l.photos).find((p) => p.src.includes(file));
  if (!found) throw new Error(`calendar.ts: no salon photo named ${file}`);
  return found;
};
const pedicureRow = photoNamed('newburyport-pedicure-row');
const treatmentHall = photoNamed('lynnfield-treatment-hall');
const polishWall = photoNamed('newburyport-polish-wall');

const anyDay = 'Any day this week';

type Draft = Omit<Post, 'channel' | 'status' | 'format'> & { format?: string };
const make =
  (channel: Channel, format: string) =>
  (post: Draft): Post => ({ status: 'drafted', channel, format, ...post });
const google = make('google', 'Update');
const social = (date: string, format: string, topic: string, photo: string, more: Partial<Post> = {}): Post => ({
  date,
  channel: 'social',
  salon: 'both',
  format,
  topic,
  photo,
  photoAt: 'both',
  status: 'drafted',
  ...more,
});
const nextdoor = make('nextdoor', 'Neighborhood note');
const journal = make('journal', 'Article');

/**
 * A showcase on a salon's Apple Maps listing. It runs from its date to `until`. Apple reviews each one first, so it is
 * sent ahead. The photo carries no text and the link carries no campaign tag, because Apple allows neither.
 */
const apple = (date: string, until: string, sendBy: string, salon: 'newburyport' | 'lynnfield', topic: string): Post => ({
  date,
  channel: 'apple',
  salon,
  topic,
  format: 'Showcase',
  button: 'Book',
  when: `Until ${until}`,
  checks: [`Send it to Apple by ${sendBy}.`, 'Apple has to approve the salon’s listing and its Book link first.', 'Once Apple approves it, the wording can’t be changed.'],
  photo: '',
  status: 'drafted',
});

const plan: Post[] = [
  // Week of January 4
  google({
    date: '2027-01-04',
    salon: 'newburyport',
    topic: 'Pedicure, in a client’s words',
    button: 'Book',
    checks: ['The client quote needs the owner’s OK.'],
    photo: 'The Newburyport pedicure row. Already on the website.',
    image: pedicureRow,
  }),
  google({
    date: '2027-01-05',
    salon: 'lynnfield',
    topic: 'Pedicure: what’s included',
    button: 'Book',
    photo: 'A pedicure chair or a finished pedicure at Lynnfield.',
    photoAt: 'lynnfield',
  }),
  social('2027-01-05', 'Reel', 'The steps of a pedicure', 'A short video of one Signature Pedicure, feet and hands only.'),
  social('2027-01-07', 'Photo', 'A finished pedicure', 'One finished pedicure, close up.'),
  social('2027-01-09', 'Photo', 'A fresh liner for every pedicure', 'The Newburyport pedicure row. Already on the website.', {
    image: pedicureRow,
    better: 'Pedicure chairs, clean and empty, with a new liner in the basin.',
  }),
  nextdoor({
    date: '2027-01-06',
    when: anyDay,
    salon: 'newburyport',
    topic: 'How to find the Newburyport salon',
    photo: 'The Newburyport door, with the Meraki name showing.',
    photoAt: 'newburyport',
  }),

  // Week of January 11
  google({
    date: '2027-01-11',
    salon: 'newburyport',
    topic: 'Nail salon: what to expect',
    button: 'Book',
    photo: 'The front of the Newburyport salon, with the Meraki name on the door.',
    photoAt: 'newburyport',
  }),
  google({
    date: '2027-01-12',
    salon: 'lynnfield',
    topic: 'Facials and HydraFacials',
    button: 'Book',
    photo: 'The hallway to the Lynnfield treatment rooms. Already on the website.',
    image: treatmentHall,
  }),
  social('2027-01-12', 'Reel', 'First visit: how to find us', 'A short video from the car to the door, at each salon.', { photoAt: 'both' }),
  social('2027-01-14', 'Carousel', 'First visit, step by step', 'The front desk, a sealed tool pouch and a manicure in progress.'),
  social('2027-01-16', 'Photo', 'Facials and HydraFacials, in Lynnfield only', 'The hallway to the Lynnfield treatment rooms. Already on the website.', {
    salon: 'lynnfield',
    image: treatmentHall,
    better: 'The Lynnfield treatment room, made up and ready, with no client in it.',
    photoAt: 'lynnfield',
  }),

  // Week of January 18
  google({ date: '2027-01-18', salon: 'newburyport', topic: 'Gel X', button: 'Book', photo: 'A finished Gel X set done in Newburyport.', photoAt: 'newburyport' }),
  google({ date: '2027-01-19', salon: 'lynnfield', topic: 'Gel X', button: 'Book', photo: 'A different Gel X set, done in Lynnfield.', photoAt: 'lynnfield' }),
  social('2027-01-19', 'Reel', 'Gel X: what it costs', 'A short video of one Gel X set, from sizing to finished.'),
  social('2027-01-21', 'Carousel', 'Gel X or acrylic?', 'One real Gel X set and one real acrylic set, in the same light.'),
  social('2027-01-23', 'Photo', 'A finished Gel X set', 'One finished Gel X set, on a plain background.'),
  journal({
    date: '2027-01-20',
    when: anyDay,
    salon: 'both',
    topic: 'What Gel X nails are, and how they compare with acrylic',
    checks: ['Needs facts from the owner before it’s written.'],
    photo: 'A Gel X set and an acrylic set. The posts this week can share them.',
    photoAt: 'both',
  }),

  // Week of January 25
  google({ date: '2027-01-25', salon: 'newburyport', topic: 'Brazilian wax', button: 'Book', photo: 'The waxing room, ready, with nobody in it.', photoAt: 'newburyport' }),
  google({
    date: '2027-01-26',
    salon: 'lynnfield',
    topic: 'Manicure: Signature or gel',
    button: 'Book',
    photo: 'A manicure in progress at Lynnfield, hands only.',
    photoAt: 'lynnfield',
  }),
  social('2027-01-26', 'Reel', 'Which manicure to choose', 'A few seconds of each manicure.'),
  social('2027-01-28', 'Carousel', 'Waxing: how long hair has to be', 'Warm wax, clean wooden sticks and folded towels. No body photos.', {
    checks: ['If this post moves, change “mid-February”: it’s two to three weeks after the post goes up.'],
  }),
  social('2027-01-30', 'Photo', 'A client review', 'The Newburyport polish wall. Already on the website.', {
    image: polishWall,
    checks: ['The client quote needs the owner’s OK.'],
  }),
  nextdoor({ date: '2027-01-27', when: anyDay, salon: 'lynnfield', topic: 'Hello from the Lynnfield salon', photo: 'The front of the Lynnfield salon.', photoAt: 'lynnfield' }),

  // Week of February 1
  google({
    date: '2027-02-01',
    salon: 'newburyport',
    topic: 'Valentine’s nails',
    button: 'Book',
    photo: 'A real red or pink gel manicure done in Newburyport.',
    photoAt: 'newburyport',
  }),
  google({ date: '2027-02-02', salon: 'lynnfield', topic: 'Valentine’s nails', button: 'Book', photo: 'A different set, done in Lynnfield.', photoAt: 'lynnfield' }),
  social('2027-02-02', 'Reel', 'Three real looks for Valentine’s Day', 'A short video of three finished sets.', { checks: ['Change the list to match the sets in the video.'] }),
  social('2027-02-04', 'Photo', 'Book early for Valentine’s weekend', 'A finished hand beside a red or pink polish bottle.'),
  social('2027-02-06', 'Photo', 'Tip: bring a photo of the look you want', 'A phone with a photo of our work, beside the finished set.'),
  nextdoor({
    date: '2027-02-03',
    when: anyDay,
    salon: 'newburyport',
    topic: 'Open on Valentine’s weekend',
    photo: 'A finished Valentine’s set done in Newburyport.',
    photoAt: 'newburyport',
  }),

  // Week of February 8
  google({
    date: '2027-02-08',
    salon: 'newburyport',
    topic: 'Lash extensions',
    button: 'Book',
    photo: 'A real lash set done at Meraki, close up, with no filter.',
    photoAt: 'newburyport',
  }),
  google({
    date: '2027-02-09',
    salon: 'lynnfield',
    topic: 'Nail salon: what to expect',
    button: 'Book',
    photo: 'The front of the Lynnfield salon or the front desk.',
    photoAt: 'lynnfield',
  }),
  social('2027-02-09', 'Reel', 'Lashes: three sets side by side', 'A short video of the three finished lash sets.'),
  social('2027-02-11', 'Photo', 'Gift cards', 'A real gift card beside a finished manicure.', { checks: ['Goes in Stories too. Not on Google.'] }),
  social('2027-02-13', 'Carousel', 'Last nail looks before the 14th', 'Three or four real sets finished that week, with no nail art.'),
  nextdoor({
    date: '2027-02-12',
    when: 'Post by this day',
    salon: 'lynnfield',
    topic: 'Open on Presidents’ Day and in vacation week',
    photo: 'A child’s finished polish, hands only, with a parent’s OK.',
    photoAt: 'lynnfield',
  }),

  // Week of February 15
  google({
    date: '2027-02-15',
    salon: 'newburyport',
    topic: 'Gel pedicure before a trip',
    button: 'Book',
    photo: 'A bright gel pedicure done in Newburyport.',
    photoAt: 'newburyport',
  }),
  google({
    date: '2027-02-16',
    salon: 'lynnfield',
    topic: 'Gel pedicure before a trip',
    button: 'Book',
    photo: 'A gel pedicure done in Lynnfield, in another color.',
    photoAt: 'lynnfield',
  }),
  social('2027-02-16', 'Reel', 'A gel pedicure, ready for vacation', 'A short video of gel polish going on, ending on the finished toes.'),
  social('2027-02-18', 'Carousel', 'Looking after your gel while you’re away', 'A finished gel set holding sunglasses or a passport cover.'),
  social('2027-02-20', 'Photo', 'Picking a color', 'The polish wall at either salon, in daylight. A new photo, not the January one.'),
  journal({
    date: '2027-02-17',
    when: anyDay,
    salon: 'both',
    topic: 'How long a gel pedicure lasts, and when socks and shoes are fine',
    checks: ['Needs facts from the owner before it’s written.'],
    photo: 'A finished gel pedicure. The posts this week can share it.',
    photoAt: 'both',
  }),

  // Week of February 22
  google({
    date: '2027-02-22',
    salon: 'newburyport',
    topic: 'Gel manicure',
    button: 'Book',
    photo: 'A gel manicure in a spring color, done in Newburyport.',
    photoAt: 'newburyport',
  }),
  google({
    date: '2027-02-23',
    salon: 'lynnfield',
    topic: 'Brow lamination',
    button: 'Book',
    photo: 'One real brow lamination done in Lynnfield, brows only, with no filter.',
    photoAt: 'lynnfield',
  }),
  social('2027-02-23', 'Reel', 'Brow lamination, in Lynnfield only', 'Brows before, during and after, in the same light.', { salon: 'lynnfield', photoAt: 'lynnfield' }),
  social('2027-02-25', 'Carousel', 'Gel manicure looks', 'Four real gel manicures in different colors.'),
  social('2027-02-27', 'Question', 'What would you like to see in March?', 'A relaxed photo of either salon, in daylight.'),
];

plan.push(
  apple('2027-01-11', 'January 31', 'Wednesday, January 6', 'newburyport', 'Pedicures'),
  apple('2027-01-11', 'January 31', 'Wednesday, January 6', 'lynnfield', 'Facials and HydraFacials'),
  apple('2027-02-01', 'February 14', 'Wednesday, January 27', 'newburyport', 'Valentine’s nails'),
  apple('2027-02-01', 'February 14', 'Wednesday, January 27', 'lynnfield', 'Valentine’s nails'),
  apple('2027-02-15', 'February 28', 'Wednesday, February 10', 'newburyport', 'Gel pedicure before a trip'),
  apple('2027-02-15', 'February 28', 'Wednesday, February 10', 'lynnfield', 'Gel pedicure before a trip'),
);

/** Upkeep on both Yelp pages. Tasks, not posts, so they aren't counted. Never ask a guest for a Yelp review: Yelp forbids it. */
export interface YelpTask {
  date: string;
  text: string;
  then?: string;
  okFirst?: boolean;
}
/** “Yelp: check hours…”, for the places that name Yelp first. */
export const yelpText = (t: YelpTask) => (t.text.includes('Yelp') ? t.text : `Yelp: ${t.text[0].toLowerCase()}${t.text.slice(1)}`);
export const yelpTasks: YelpTask[] = [
  { date: '2027-01-06', text: 'Check hours, phone, services and links' },
  { date: '2027-01-13', text: 'Add five real photos to each page', okFirst: true },
  { date: '2027-01-20', text: 'Reply to reviews on Yelp', then: 'The owner approves and posts each reply.' },
  { date: '2027-02-10', text: 'Add five new photos to each page', okFirst: true },
  { date: '2027-02-24', text: 'Reply to new reviews, and check hours again' },
];

/** Google review replies: something to do every day, not a post, so it isn't counted. To change the pace, change `perDay`. */
export const replies = { perDay: '2 to 5', from: '2027-01-02', until: '2027-02-28' };
export const replyText = `Reply to ${replies.perDay} Google reviews, newest first`;
export const newReviewRule = 'A brand-new review goes to the front of the line.';
export const repliesOn = (date: string) => date >= replies.from && date <= replies.until;

/** On Facebook the captions are the same, except for the line about the link. */
const onFacebook = (text: string) =>
  text.includes('The link is in our bio.')
    ? ['On Facebook, end with “Buy one online: merakispainc.com/gift-cards/”.']
    : text.includes('Reserve your experience through the link in our bio.')
      ? ['On Facebook, write “Reserve your experience: merakispainc.com/book/” in place of “Reserve your experience through the link in our bio”.']
      : [];

/** Wording that is ready moves the post along to the owner. */
export const posts: Post[] = plan.map((post) => {
  const words = wording[`${post.channel} ${post.date}${post.channel === 'apple' ? ` ${post.salon}` : ''}`];
  if (!words) return post;
  const checks = [...(post.checks ?? []), ...(post.channel === 'social' ? onFacebook(words.text) : [])];
  // With a photo from the website, the plan's own line says which one it is.
  return { ...post, ...words, status: 'waiting', photo: post.image ? post.photo : (words.photo ?? post.photo), checks: checks.length ? checks : undefined };
});

export interface Week {
  /** Monday. */
  start: string;
  theme: string;
  season: string;
}
export const weeks: Week[] = [
  { start: '2027-01-04', theme: 'Pedicures', season: 'New year' },
  { start: '2027-01-11', theme: 'First visits', season: 'First-time guests' },
  { start: '2027-01-18', theme: 'Gel X', season: 'Martin Luther King Jr. Day is Monday' },
  { start: '2027-01-25', theme: 'Manicures and waxing', season: 'Winter' },
  { start: '2027-02-01', theme: 'Valentine’s nails', season: 'Two weeks to Valentine’s Day' },
  { start: '2027-02-08', theme: 'Lashes and gift cards', season: 'Valentine’s Day is Sunday' },
  { start: '2027-02-15', theme: 'Gel pedicures before a trip', season: 'School vacation week' },
  { start: '2027-02-22', theme: 'Brows and gel manicures', season: 'Getting ready for spring' },
];

/**
 * Where the promotions fall. Placeholders only: no offer, amount or point value is approved, so none is shown. They are
 * not posts, they aren't counted, and they replace nothing for now.
 */
export interface Promotion {
  date: string;
  /** The last day, for one that runs over several days. */
  until?: string;
  name: string;
  where: string;
  /** Not a post, so there is no wording to approve. */
  inSalons?: boolean;
  /** The channel filters it answers to, besides “All” and “Promotions”. */
  channels: ('instagram' | 'facebook')[];
}
export const promotions: Promotion[] = [
  { date: '2027-01-02', name: 'Client Rewards: first open day. Points start January 1.', where: 'In the salons only', inSalons: true, channels: [] },
  { date: '2027-01-14', name: 'Client Rewards: how it works', where: 'Instagram, Facebook and Stories', channels: ['instagram', 'facebook'] },
  { date: '2027-01-28', name: 'Client Rewards: reminder', where: 'Stories', channels: ['instagram'] },
  { date: '2027-01-30', name: 'Valentine’s promotion: announced', where: 'Instagram, Facebook and Stories', channels: ['instagram', 'facebook'] },
  {
    date: '2027-02-01',
    until: '2027-02-14',
    name: 'Valentine’s promotion: running',
    where: 'Instagram, Facebook, Stories, and signs at both desks',
    channels: ['instagram', 'facebook'],
  },
  { date: '2027-02-11', name: 'Gift cards for Valentine’s', where: 'Instagram, Facebook and Stories', channels: ['instagram', 'facebook'] },
];
export const promotionStatus = (p: Promotion) => (p.inSalons ? 'In the salons' : 'Waiting for the owner’s OK');

/** Days that matter for the plan. `due` is a date the owner's OK is needed by. */
export const dayNotes: Record<string, { label: string; due?: boolean }> = {
  '2027-01-01': { label: 'Both salons closed' },
  '2027-01-02': { label: 'OK needed: week of January 4', due: true },
  '2027-01-08': { label: 'OK needed: rest of January', due: true },
  '2027-01-18': { label: 'Martin Luther King Jr. Day' },
  '2027-01-22': { label: 'OK needed: all of February', due: true },
  '2027-02-14': { label: 'Valentine’s Day' },
  '2027-02-15': { label: 'Presidents’ Day' },
};

export const approvals: [string, string][] = [
  ['Saturday, January 2', 'Wording for the week of January 4, and the client quote. If it’s late, that week moves back.'],
  ['Friday, January 8', 'The rest of January.'],
  ['Friday, January 22', 'All of February.'],
  ['The Friday before each week', 'That week’s photos. The first set is due Saturday, January 2.'],
];

export type Verdict = 'Yes' | 'Light' | 'Upkeep only' | 'Not yet';
export const channelPlan: { name: string; verdict: Verdict; often: string; job: string; why: string; first?: boolean }[] = [
  {
    name: 'Google profile, Newburyport',
    verdict: 'Yes',
    first: true,
    often: 'Once a week, Monday',
    job: 'Name a service and the town, with a Book button.',
    why: 'People see the profile when they look for a salon nearby. This one gets the most calls and clicks.',
  },
  {
    name: 'Google profile, Lynnfield',
    verdict: 'Yes',
    first: true,
    often: 'Once a week, Tuesday',
    job: 'The same service, or one only Lynnfield offers.',
    why: 'The same reason. The wording is always different from Newburyport’s.',
  },
  {
    name: 'Instagram feed',
    verdict: 'Yes',
    often: '3 a week: Tuesday, Thursday, Saturday',
    job: 'Tuesday, a reel of the week’s service. Thursday, a result or a how-to-choose post. Saturday, the salon, a review or a tip.',
    why: 'Finished nails are easier to show than to describe.',
  },
  {
    name: 'Instagram Stories',
    verdict: 'Yes',
    often: '2 to 3 days a week',
    job: 'Share the post again, and ask a question.',
    why: 'It’s quick, and it brings people back to the post. Open times go up only if the salon confirms them.',
  },
  {
    name: 'Facebook',
    verdict: 'Yes',
    often: 'Same days as Instagram',
    job: 'Reuse the Instagram post.',
    why: 'No extra work.',
  },
  { name: 'Nextdoor', verdict: 'Light', often: 'Twice a month', job: 'A helpful local note, not an ad.', why: 'It reaches people who live near each salon.' },
  {
    name: 'Website journal',
    verdict: 'Light',
    often: 'One article a month',
    job: 'Answer a question people really search for.',
    why: 'It also gives the posts something to link to.',
  },
  {
    name: 'Apple Maps',
    verdict: 'Light',
    often: '6 showcases, three for each salon',
    job: 'A photo, a short heading, a line of text and a button on the salon’s listing.',
    why: 'It’s free, and each one runs for two or three weeks. Apple reviews it first, so it goes in at least three days ahead.',
  },
  {
    name: 'Yelp',
    verdict: 'Upkeep only',
    often: '5 upkeep days, no posts',
    job: 'Keep the details right, add real photos and reply to reviews.',
    why: 'Posts are part of Yelp’s paid upgrade. Never ask guests for a Yelp review: Yelp’s rules forbid it. The review ask at the desk is for Google only.',
  },
  {
    name: 'Email and text',
    verdict: 'Not yet',
    often: 'None for now',
    job: 'News for people who are already clients.',
    why: 'It waits for the owner’s OK.',
  },
  {
    name: 'TikTok and Pinterest',
    verdict: 'Not yet',
    often: 'None for now',
    job: 'Short videos and looks to save.',
    why: 'Worth it only once there are enough real videos every week.',
  },
  {
    name: 'Paid ads',
    verdict: 'Not yet',
    often: 'None in this plan',
    job: 'Reach people who don’t follow the salons.',
    why: 'A separate decision, so it isn’t part of this calendar.',
  },
];

export const recommendations: [string, string][] = [
  ['Short on time? Keep the essentials.', 'Keep the Google posts and one Instagram reel a week. Drop the rest.'],
  ['One theme a week, everywhere.', 'Change the wording for each place.'],
  ['Name the service and the town first.', 'Both belong in the first line.'],
  ['Write each salon its own Google post.', 'The two are never the same.'],
  ['Take photos once a week at each salon.', 'Ask the client every time.'],
  ['Reply to every review, and keep asking every guest.', 'This matters more for the map than posts do.'],
  ['Look at the results around February 1 and March 1.', 'Google: calls, website clicks and directions. Instagram: saves and messages. Website: Book taps from each post.'],
];
export const weeklyPhotos = ['Two or three finished sets', 'One pedicure', 'One of the salon'];

/* Dates are plain calendar days, so they are read as UTC and never shift. */
const day = (date: string) => new Date(`${date}T00:00:00Z`);
export const format = (date: string, options: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat('en-US', { timeZone: 'UTC', ...options }).format(day(date));
export const addDays = (date: string, n: number) => new Date(day(date).getTime() + n * 86400000).toISOString().slice(0, 10);
export const longDate = (date: string) => format(date, { weekday: 'long', month: 'long', day: 'numeric' });
/** The Friday before the week. January 1 is a holiday, so the first set is due a day later. */
export const photosBy = (start: string) => addDays(start, start === '2027-01-04' ? -2 : -3);
export const weekOf = (start: string) => posts.filter((p) => p.date >= start && p.date <= addDays(start, 6));
