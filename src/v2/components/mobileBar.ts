/**
 * The fixed bar at the bottom of the screen on phones (ShellV2's MobileBar).
 * On /book/ the shell leaves an empty slot in it with this id, and the booking
 * chooser fills it with "Book now" on the one-salon hand-off. Kept in its
 * own file so the chooser island does not pull in the whole shell.
 */
export const MOBILE_BOOK_SLOT = 'v2-mobile-book';

/**
 * On phones the bar stays out of the way while a page's own opening buttons are
 * still to come or on screen, and slides up once they have scrolled off the top
 * (Jan 1, 2027: two Book now buttons showed at once). The row of buttons at the
 * top of a page carries `data-hero-actions`. A page without one, such as an
 * article, has no other way to book on its first screen, so its bar always shows.
 *
 * shell.module.css hides the bar from the first paint, so it does not flash, and
 * only where scripts run: without one the bar shows all the time, as before.
 */
export const HERO_ACTIONS = '[data-hero-actions]';
/** Set on the bar once the opening buttons are out of view. */
export const BAR_SHOWN = 'data-shown';
