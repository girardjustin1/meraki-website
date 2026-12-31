import { posts, type Channel } from './calendar';

/**
 * January's question of the week: what people ask in search, the post that answers it, and the page on the website with
 * the full answer. A Story asks it too, on `story`. Until the wording is cleared, `placeholder` marks every part of it.
 */
interface Entry {
  /** The Monday its week starts. */
  week: string;
  question: string;
  /** The post that answers it, by its day and channel in calendar.ts. */
  post: [date: string, channel: Channel];
  /** The page on the website that has the answer. */
  page: string;
  /** The day the matching Story goes up. */
  story: string;
  placeholder?: boolean;
}

const entries: Entry[] = [
  { week: '2027-01-04', question: 'Question about pedicures', post: ['2027-01-05', 'social'], page: '/services/signature-pedicure/', story: '2027-01-05', placeholder: true },
  { week: '2027-01-11', question: 'Question about a first visit', post: ['2027-01-14', 'social'], page: '/faqs/', story: '2027-01-14', placeholder: true },
  { week: '2027-01-18', question: 'Question about Gel X', post: ['2027-01-21', 'social'], page: '/services/gel-x-full-set/', story: '2027-01-21', placeholder: true },
  { week: '2027-01-25', question: 'Question about waxing', post: ['2027-01-28', 'social'], page: '/services/waxing/', story: '2027-01-28', placeholder: true },
];

export const questions = entries.map(({ post: [date, channel], ...entry }) => {
  const post = posts.find((p) => p.date === date && p.channel === channel);
  if (!post) throw new Error(`questions.ts: no ${channel} post on ${date}`);
  return { ...entry, post };
});
export type Question = (typeof questions)[number];
export const questionFor = (week: string) => questions.find((q) => q.week === week);
export const storyOn = (date: string) => questions.find((q) => q.story === date);
