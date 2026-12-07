/**
 * The fixed bar at the bottom of the screen on phones (ShellV2's MobileBar).
 * On /book/ the shell leaves an empty slot in it with this id, and the booking
 * chooser fills it with "Book now" on the one-salon hand-off. Kept in its
 * own file so the chooser island does not pull in the whole shell.
 */
export const MOBILE_BOOK_SLOT = 'v2-mobile-book';
