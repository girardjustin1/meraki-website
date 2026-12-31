import { posts, type Channel, type Salon, type Status } from './calendar';

/**
 * January's top questions: what people ask in search, one each week, where it is answered, and the page on the website
 * with the full answer. Some are answered in a new Story, on a day of its own. The others are answered in posts already
 * on the plan, and the first of those is shared to Stories. Stories aren't posts, so they aren't counted. The wording is
 * word for word as it was cleared for search on December 31, 2026. The owner has not approved any of it.
 */
interface Entry {
  /** The Monday its week starts. */
  week: string;
  question: string;
  /** The day of a new Story, or the posts that answer it, by day, channel and salon in calendar.ts. */
  answer: { story: string; text: string; photo: string } | { posts: [date: string, channel: Channel, salon: Salon][] };
  /** The page on the website that has the answer. */
  page: string;
  /** One more Story in the same week, besides the question of the week. */
  extra?: boolean;
  /** The link sticker on the Story. The end of the address shows which Story a visit came from. */
  sticker: { text: string; link: string };
  status: Status;
}

const entries: Entry[] = [
  {
    week: '2027-01-04',
    question: 'How much is a pedicure?',
    answer: {
      story: '2027-01-06',
      text: 'Express Pedicure, $35\nSignature Pedicure, $50\nGel Pedicure, $65\nSeasonal Spa Pedicure, $70\n\nThe same at both salons',
      photo: 'One finished pedicure, or a plain background.',
    },
    page: '/faqs/#pricing-payment',
    sticker: {
      text: 'See pedicure prices',
      link: 'https://www.merakispainc.com/faqs/?utm_source=instagram&utm_medium=social&utm_campaign=weekly-posts&utm_content=story-pedicure-price-2027-01-06#pricing-payment',
    },
    status: 'waiting',
  },
  {
    week: '2027-01-11',
    question: 'Are you open on Sundays?',
    answer: { story: '2027-01-15', text: 'Yes, 10 AM to 5 PM\nNewburyport and Lynnfield', photo: 'The front of either salon.' },
    page: '/locations/',
    sticker: {
      text: 'Find your salon',
      link: 'https://www.merakispainc.com/locations/?utm_source=instagram&utm_medium=social&utm_campaign=weekly-posts&utm_content=story-sunday-hours-2027-01-15',
    },
    status: 'waiting',
  },
  {
    week: '2027-01-18',
    question: 'How much do Gel X nails cost?',
    answer: { posts: [['2027-01-19', 'social', 'both']] },
    page: '/services/gel-x-full-set/',
    sticker: {
      text: 'Gel X prices',
      link: 'https://www.merakispainc.com/services/gel-x-full-set/?utm_source=instagram&utm_medium=social&utm_campaign=weekly-posts&utm_content=story-gel-x-price-2027-01-19',
    },
    status: 'waiting',
  },
  {
    week: '2027-01-25',
    question: 'How long does hair have to be to wax?',
    answer: {
      posts: [
        ['2027-01-28', 'social', 'both'],
        ['2027-01-25', 'google', 'newburyport'],
      ],
    },
    page: '/journal/how-long-should-hair-be-before-waxing/',
    sticker: {
      text: 'Read the waxing guide',
      link: 'https://www.merakispainc.com/journal/how-long-should-hair-be-before-waxing/?utm_source=instagram&utm_medium=social&utm_campaign=weekly-posts&utm_content=story-waxing-hair-length-2027-01-28',
    },
    status: 'waiting',
  },
  {
    week: '2027-01-25',
    question: 'Structured gel or a gel manicure?',
    answer: {
      story: '2027-01-27',
      text: 'Gel Manicure, $45\nGel color brushed onto your natural nails\n\nStructured Gel, from $65\nA thicker layer of gel, for extra strength while your nails grow',
      photo: 'One finished gel manicure or structured gel set, close up.',
    },
    page: '/journal/gel-dip-or-structured-gel/',
    sticker: {
      text: 'Compare the two',
      link: 'https://www.merakispainc.com/journal/gel-dip-or-structured-gel/?utm_source=instagram&utm_medium=social&utm_campaign=weekly-posts&utm_content=story-structured-gel-2027-01-27',
    },
    extra: true,
    status: 'waiting',
  },
];

const find = ([date, channel, salon]: [string, Channel, Salon]) => {
  const post = posts.find((p) => p.date === date && p.channel === channel && p.salon === salon);
  if (!post) throw new Error(`questions.ts: no ${channel} post for ${salon} on ${date}`);
  return post;
};

export const questions = entries.map(({ answer, ...entry }) => ({
  ...entry,
  /** The day of its new Story, if it has one. */
  story: 'story' in answer ? answer.story : undefined,
  /** What the Story says under the question. */
  text: 'story' in answer ? answer.text : undefined,
  photo: 'story' in answer ? answer.photo : undefined,
  posts: 'posts' in answer ? answer.posts.map(find) : [],
}));
export type Question = (typeof questions)[number];

export const questionFor = (week: string) => questions.find((q) => q.week === week && !q.extra);
/** The new Stories on a day. */
export const storiesOn = (date: string) => questions.filter((q) => q.story === date);
/** The question whose post is shared to Stories on a day. */
export const sharedOn = (date: string) => questions.find((q) => q.posts[0]?.date === date);
export const storyDays = questions.flatMap((q) => q.story ?? []);
