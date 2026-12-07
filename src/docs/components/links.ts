/**
 * Link helpers for the docs pages. Story ids are derived from titles the same
 * way Storybook derives them, so a link is written as a path a person can
 * read. Story files that moved keep their old path as a pinned `id` (see the
 * prefixes below); docs pages that moved are redirected in
 * `.storybook/redirects.ts`.
 */

/** Storybook's own id rule (storybook/internal/csf `sanitize`). */
const sanitize = (text: string) =>
  text
    .toLowerCase()
    .replace(/[ ’–—―′¿'`~!@#$%^&*()_|+\-=?;:'",.<>{}[\]\\/]/gi, '-')
    .replace(/-+/g, '-')
    .replace(/^-+/, '')
    .replace(/-+$/, '');

/** A docs page by its sidebar title: `docs('Brand/Style guide')`. */
export const docs = (title: string) => `./?path=/docs/${sanitize(title)}--docs`;

/**
 * A story by its sidebar title and its export name, spaced as Storybook spaces
 * it: `story('Prototypes/…/Locations', 'Lynnfield Mobile')` for the export
 * `LynnfieldMobile`. A story's display `name` does not change its id.
 */
export const story = (title: string, name: string) => `./?path=/story/${sanitize(title)}--${sanitize(name)}`;

const isLocal = () => typeof window !== 'undefined' && /^(localhost|127\.0\.0\.1)$/.test(window.location.hostname);

/**
 * A page of the website itself. Locally that is the Astro dev server; on
 * GitHub Pages Storybook lives at /meraki-website/storybook/, one folder below
 * the site, so the site is `../`.
 */
export const site = (path = '/') => `${isLocal() ? 'http://localhost:4321/' : '../'}${path.replace(/^\//, '')}`;

/**
 * Story-link prefixes. These are the sidebar paths the story files had before
 * the Nov 30 reorganization. Each file pins its `id` to that path, so
 * `story(`${NOV15}/Home`, 'Desktop')` still resolves now that the stories sit
 * under "Site pages", "Archive" and "Components". Use them with `story()` only;
 * for a docs page, pass `docs()` the title shown in the sidebar today.
 */
export const NOV15 = 'Prototypes/Nov 15, 2026 · New site';
export const NOV13 = 'Prototypes/Nov 13, 2026 · Client edits';
export const SITE_KIT = 'Design System/Site components · Nov 15';

/** Published links. The dated frozen prototypes were retired in Dec 2026; each round's pages are in Storybook. */
export const published = {
  latest: 'https://girardjustin1.github.io/meraki-website/',
  storybook: 'https://girardjustin1.github.io/meraki-website/storybook/',
  currentSite: 'https://www.merakispainc.com/',
  /** The designer's portfolio, for the credit line. */
  portfolio: 'https://girardjustin.com',
};
