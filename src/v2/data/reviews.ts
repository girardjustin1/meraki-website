/**
 * Real Google reviews for both salons: every five-star review with text, read from Google (via Localo) on
 * Nov 30, 2026 by the SEO session. Review text is shown exactly as written; authors as "First L.".
 *
 * Two tags in reviews.json, set by hand on Nov 30, 2026 (recheck when the file is refreshed):
 *   namesTeamMember  the text names a member of the team (the owner included). Hidden while
 *                    HIDE_STAFF_NAMED_REVIEWS is on.
 *   notShown         never quoted, with the reason: out of date (Covid rules, the closed Christmas Tree
 *                    Shop, "the sisters"), a service not on the menu, or out of context.
 * The 88 reviews that name no one were read in full. The 145 that name someone were tagged by name and
 * only keyword-checked, so read them before turning the switch off.
 *
 * To become a live feed this file's JSON should be rewritten by a scheduled job before each build.
 * Until then it is a snapshot; `fetched` says how old.
 */
import data from './reviews.json';
import type { LocationSlug } from './site';

export interface Review {
  id: string;
  location: LocationSlug;
  rating: number;
  text: string;
  author: string;
  date: string;
  /** The text names a member of the team. */
  namesTeamMember?: boolean;
  /** Why this review is never quoted. */
  notShown?: string;
}

export const reviewsFetched = data.fetched;

export const namesTeamMember = (review: Review) => review.namesTeamMember === true;

/**
 * THE SWITCH. Justin, Nov 30, 2026: no review that names a team member is shown anywhere on the site (location
 * pages, the mixed carousels on Home, About, Plan your visit and the service pages, and the marketing kit).
 * Every star-rating line stays. The owner OK'd quoting Google reviews, but naming a technician is still
 * unconfirmed. reviews.json holds only the reviews the site shows; the full set, with the ones that name
 * staff, is kept in the project's private files. When she OKs it, add the chosen ones back and set this to false.
 */
export const HIDE_STAFF_NAMED_REVIEWS = true;

/** Every review the site may show, after the switch above. */
export const allReviews = (data.reviews as Review[]).filter((r) => !r.notShown && !(HIDE_STAFF_NAMED_REVIEWS && namesTeamMember(r)));

export const reviewsFor = (location: LocationSlug) => allReviews.filter((r) => r.location === location);

/** Alternates locations, newest first, so a mixed carousel names both salons. */
export const mixedReviews = (limit = 10): Review[] => {
  const queues = [reviewsFor('lynnfield'), reviewsFor('newburyport')];
  const out: Review[] = [];
  for (let i = 0; out.length < limit && (queues[0][i] || queues[1][i]); i++) {
    for (const q of queues) if (q[i] && out.length < limit) out.push(q[i]);
  }
  return out;
};

/** Reviews whose text mentions any of the given words, e.g. a service family. */
export const reviewsMentioning = (words: string[], limit = 8): Review[] => {
  const pattern = new RegExp(`\\b(${words.join('|')})`, 'i');
  const hits = allReviews.filter((r) => pattern.test(r.text));
  return (hits.length >= 3 ? hits : mixedReviews(limit)).slice(0, limit);
};

export const reviewMonth = (iso: string) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString('en-US', { month: 'long', year: 'numeric', timeZone: 'UTC' });
