import { newReviewRule, posts, replies, repliesOn, replyText, weeks, yelpTasks, yelpText, type Channel, type Post } from '../../reviews/content-calendar/calendar';
import { sharedOn, storiesOn } from '../../reviews/content-calendar/questions';

/**
 * January 2027: the objectives and what to do each day. The posts come from the content calendar (calendar.ts), so the
 * two never disagree. Everything else is here. Targets are proposals.
 */

export type Who = 'Owner' | 'Justin' | 'Salons' | 'Marketing';
export type Where = 'both' | 'newburyport' | 'lynnfield';

export interface Task {
  /** Stays the same, so a tick is remembered. */
  id: string;
  text: string;
  who: Who[];
  /** Shown in place of `who`, such as “Front desk”. */
  by?: string;
  where: Where;
  /** Can't go out until the owner has approved the wording and Justin has said yes. */
  okFirst?: boolean;
  /** Its day in the content calendar. */
  day?: string;
  /** What the link to that day says. */
  see?: string;
}

export interface Objective {
  title: string;
  target: string;
  why?: string;
  how: string;
}

export const objectives: Objective[] = [
  {
    title: 'Get new Google reviews at both salons, and answer every one',
    target: '4 new reviews at each salon by January 31. 8 is the stretch.',
    why: 'Busy nearby salons get about 4 to 8 a month.',
    how: `Ask every guest at checkout, and reply to ${replies.perDay} reviews a day, newest first. ${newReviewRule}`,
  },
  {
    title: 'Great service at every visit',
    target: 'Every problem reaches the owner the same day.',
    how: 'Check in with each guest before they leave, fix problems on the spot, and tell the owner the same day.',
  },
  {
    title: 'Real photos and one Google post a week',
    target: '8 to 10 nail photos on Newburyport’s Google profile, 10 new photos from Lynnfield, and a Google post every week for each salon.',
    why: 'Posts, Google and Instagram all wait on photos. Newburyport’s Google profile has no finished nails from us.',
    how: 'Each salon sends three to five photos every Friday, with the guest’s OK.',
  },
  {
    title: 'Bring guests back',
    target: 'The desk offers the next appointment to every guest, and any points problem is fixed the same day.',
    why: 'These guests already know us. Client Rewards starts this month.',
    how: 'Offer the next appointment before the guest leaves, and check that points are added correctly.',
  },
  {
    title: 'Lynnfield: fill open facial and HydraFacial appointments',
    target: 'Open times checked every Monday before anything is promoted.',
    why: 'Only Lynnfield offers them.',
    how: 'Check the esthetician’s open times first, then post about them.',
  },
];

const daily: Omit<Task, 'id'>[] = [
  { text: 'Ask every guest for a Google review at checkout. Everyone, not only happy guests, and never for a reward.', who: ['Salons'], by: 'Front desk', where: 'both' },
  { text: 'Offer the next appointment before the guest leaves.', who: ['Salons'], by: 'Front desk', where: 'both' },
  { text: 'Take one photo of finished work, with the guest’s OK.', who: ['Salons'], where: 'both' },
  { text: 'Check in with each guest before they leave. Fix problems on the spot, and tell the owner the same day.', who: ['Salons'], by: 'Front desk', where: 'both' },
  { text: `Check for new reviews and draft a reply. ${newReviewRule}`, who: ['Marketing'], where: 'both' },
];

/** The list starts fresh each day. On New Year's Day the salons are closed, so their part is left out. */
export const dailyFor = (date: string): Task[] => daily.filter((t) => date !== '2027-01-01' || !t.who.includes('Salons')).map((t) => ({ ...t, id: `${date} daily ${t.text}` }));

export const everyWeek: [string, string][] = [
  ['Monday', 'Google post for Newburyport, and last week’s numbers.'],
  ['Tuesday', 'Google post for Lynnfield, Instagram and Facebook, 10 AM meeting.'],
  ['Wednesday', 'Website and listings.'],
  ['Thursday', 'Instagram and Facebook, 10 AM meeting.'],
  ['Friday', 'Photos and wording for next week.'],
  ['Saturday', 'Instagram and Facebook.'],
  ['Sunday', 'Google review replies, as on every day, and the daily list.'],
];

/** Apple Maps is left out: what counts here is the day a showcase is sent, and that is in `rest`. */
const names: Record<Exclude<Channel, 'apple'>, string> = { google: 'Google post', social: 'Instagram and Facebook', nextdoor: 'Nextdoor', journal: 'Publish the article' };
const postTask = (p: Post, name: string): Omit<Task, 'id'> => ({
  text: `${name}: ${p.topic}`,
  who: [p.channel === 'journal' ? 'Marketing' : 'Justin'],
  where: p.salon,
  okFirst: p.status !== 'approved' && p.status !== 'posted',
  day: p.date,
  see: 'See post',
});

/** January's top questions: a new Story, or the post that answers one, shared to Stories. */
const storyTasks = (date: string): Omit<Task, 'id'>[] => {
  const shared = sharedOn(date);
  const task = (text: string): Omit<Task, 'id'> => ({
    text,
    who: ['Justin'],
    where: 'both',
    okFirst: true,
    day: date,
    see: 'See Story',
  });
  return [...storiesOn(date).map((q) => task(`New Story: ${q.question}`)), ...(shared ? [task(`Share the Instagram post to Stories: ${shared.question}`)] : [])];
};

type Row = [who: Who | 'Front desk' | 'Justin and owner', where: Where, text: string, okFirst?: 'ok first' | false, day?: string];
const meeting = (about?: string): Row => ['Justin and owner', 'both', `10 AM meeting${about ? `: ${about}` : ''}`];

/** Everything that isn't a post. */
const rest: Record<number, Row[]> = {
  1: [['Marketing', 'both', 'Check how the home page shows in Google']],
  2: [
    ['Owner', 'both', 'OK the wording for January 4 to 16'],
    ['Owner', 'lynnfield', 'Confirm the massage date'],
    ['Salons', 'both', 'Send the pedicure photos and video for next week'],
    ['Front desk', 'both', 'Client Rewards: first open day. Check that points were added on the first few checkouts', false, '2027-01-02'],
    ['Marketing', 'both', 'Nail repair wording on the website, and the matching lines on both Google profiles', 'ok first'],
    ['Marketing', 'both', 'Check which channels bring finished bookings'],
  ],
  4: [
    ['Owner', 'both', 'Remind both desks: ask every guest for a review'],
    ['Marketing', 'both', 'Last week’s numbers, and the “nail salon newburyport” check'],
    ['Owner', 'lynnfield', 'Check the esthetician’s open times for the next two weeks'],
    ['Marketing', 'lynnfield', 'Check that MapQuest shows the salon as open'],
    ['Marketing', 'both', 'Apple Maps: send the Book link and photos to Apple', 'ok first', '2027-01-11'],
  ],
  5: [
    meeting(),
    ['Salons', 'newburyport', 'Send 8 to 10 nail photos and one of the storefront'],
    ['Owner', 'both', 'Put the review sign at both front desks'],
    ['Owner', 'both', 'Try the inventory app with sample data'],
  ],
  6: [
    ['Owner', 'both', 'Decide the Valentine’s plans', false, '2027-01-30'],
    ['Marketing', 'newburyport', 'Add the new nail photos to Google', 'ok first'],
    ['Marketing', 'both', 'Send the owner answers to the common Google questions'],
    ['Marketing', 'both', 'Send the first Apple Maps showcases to Apple', 'ok first', '2027-01-11'],
  ],
  7: [meeting()],
  8: [
    ['Owner', 'both', 'OK the wording for the rest of January'],
    ['Salons', 'both', 'Send photos for next week: the walk from the car, front desk, polish wall, tool pouch, treatment room'],
    ['Owner', 'both', 'OK the Instagram name, bio and links'],
    ['Marketing', 'both', 'Repeat the search check'],
  ],
  11: [
    ['Marketing', 'both', 'Last week’s numbers, and before and after the new website'],
    ['Owner', 'lynnfield', 'Check the esthetician’s open times'],
  ],
  12: [meeting()],
  13: [
    ['Marketing', 'both', 'Put the common question answers on the website', 'ok first'],
    ['Marketing', 'both', 'Count new reviews. Fewer than 2 at a salon? Talk about it Thursday'],
  ],
  14: [meeting('reviews halfway through the month')],
  15: [
    ['Salons', 'both', 'Send Gel X photos for next week'],
    ['Owner', 'both', 'Check the facts for the Gel X article'],
  ],
  18: [
    ['Marketing', 'both', 'Last week’s numbers, and which questions people search'],
    ['Owner', 'lynnfield', 'Check the esthetician’s open times'],
  ],
  19: [meeting()],
  21: [meeting()],
  22: [
    ['Owner', 'both', 'OK all the wording for February'],
    ['Salons', 'both', 'Send manicure photos for next week, and Valentine’s looks for February'],
  ],
  25: [
    ['Marketing', 'both', 'Last week’s numbers'],
    ['Owner', 'lynnfield', 'Check the esthetician’s open times'],
  ],
  26: [meeting()],
  27: [
    ['Marketing', 'newburyport', 'Swap the photo that shows the Christmas tree', 'ok first'],
    ['Marketing', 'both', 'Send the Valentine’s Apple Maps showcases to Apple', 'ok first', '2027-02-01'],
  ],
  28: [meeting('plan February')],
  29: [
    ['Salons', 'both', 'Send Valentine’s nail photos for next week'],
    ['Marketing', 'both', 'New map scan, around 10:30 AM. Needs Justin’s OK first'],
  ],
  30: [['Marketing', 'both', 'Remove the old site’s page list from Google']],
  31: [['Marketing', 'both', 'Count the month: new reviews, replies, photos and posts against the targets. Results on Monday, February 1']],
};

const people: Record<Row[0], Who[]> = {
  Owner: ['Owner'],
  Justin: ['Justin'],
  Salons: ['Salons'],
  Marketing: ['Marketing'],
  'Front desk': ['Salons'],
  'Justin and owner': ['Justin', 'Owner'],
};

/** The id leaves out the number, so ticks stay if the pace changes. */
const replyTask = (date: string): Task => ({ id: `${date} replies`, text: replyText, who: ['Owner'], where: 'both', okFirst: true });

export const tasksFor = (date: string): Task[] => [
  ...[
    ...posts.flatMap((p) => (p.date === date && p.channel !== 'apple' ? [postTask(p, names[p.channel])] : [])),
    ...storyTasks(date),
    ...(rest[Number(date.slice(8))] ?? []).map(([by, where, text, ok, day]): Omit<Task, 'id'> => ({
      text,
      who: people[by],
      by,
      where,
      okFirst: !!ok,
      day,
      see: day && 'See calendar',
    })),
    ...yelpTasks
      .filter((t) => t.date === date)
      .map((t): Omit<Task, 'id'> => ({ text: yelpText(t), who: ['Marketing'], where: 'both', okFirst: t.okFirst, day: date, see: 'See calendar' })),
  ].map((t) => ({ ...t, id: `${date} ${t.text}` })),
  ...(repliesOn(date) ? [replyTask(date)] : []),
];

export const notes: Record<string, string> = { '2027-01-01': 'Both salons closed', '2027-01-18': 'Martin Luther King Jr. Day, regular hours' };

const days = Array.from({ length: 31 }, (_, i) => `2027-01-${String(i + 1).padStart(2, '0')}`);
export const firstDay = days[0];
export const lastDay = days[30];
export const month: { theme: string; days: string[] }[] = [
  { theme: 'Getting ready', days: days.slice(0, 3) },
  ...weeks.filter((w) => w.start < lastDay).map((w) => ({ theme: w.theme, days: days.slice(days.indexOf(w.start), days.indexOf(w.start) + 7) })),
];
