/**
 * What the search-led link page (/links/seo/) works out in the browser: whether a dated offer is still on,
 * and when to show the Book bar.
 */
import { todayInMassachusetts } from '../data/holidayDates';
import { showToday } from './linksToday';

export function linksSearch(root: ParentNode = document) {
  showToday(root);
  // A dated offer leaves after its last day. It starts hidden, so an old one never shows without JavaScript.
  root.querySelectorAll<HTMLElement>('[data-until]').forEach((el) => {
    el.hidden = todayInMassachusetts() > el.dataset.until!;
  });
  // The salon cards have their own Book buttons, so the bar waits until they have scrolled away.
  const bar = root.querySelector<HTMLElement>('[data-late-bar]');
  const cards = root.querySelector('[data-salon-cards]');
  if (!bar || !cards) return;
  // A page that opens above the cards (data-late-bar="early") shows the bar whenever none of their Book buttons is fully in view.
  if (bar.dataset.lateBar === 'early') {
    const inView = new Set<Element>();
    const watch = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => (e.intersectionRatio > 0.9 ? inView.add(e.target) : inView.delete(e.target)));
        bar.hidden = inView.size > 0;
      },
      { threshold: 0.91 },
    );
    cards.querySelectorAll('[data-book-button]').forEach((button) => watch.observe(button));
    return;
  }
  const watch = new IntersectionObserver(([entry]) => {
    bar.hidden = entry.isIntersecting || entry.boundingClientRect.top > 0;
  });
  watch.observe(cards);
}
