// @ts-check
import { LINKS_LIVE } from '../config/launch.mjs';

/**
 * Adds the Instagram link page, /links/ (Dec 30, 2026). Its files are in src/links/, not src/pages/, so
 * a production build without the page is the same as if the page had never been written.
 *
 *   Review build      /links/ and the versions to compare, each marked as a draft
 *   Production build  /links/ only, and only once LINKS_LIVE is true (src/config/launch.mjs)
 *
 * @param {{ production: boolean }} options
 * @returns {import('astro').AstroIntegration}
 */
export default function linksPage({ production }) {
  return {
    name: 'links-page',
    hooks: {
      'astro:config:setup': ({ injectRoute }) => {
        if (!production || LINKS_LIVE) injectRoute({ pattern: '/links/[...version]', entrypoint: './src/links/LinkPage.astro', prerender: true });
        if (!production) injectRoute({ pattern: '/links/[review]', entrypoint: './src/links/ReviewPages.astro', prerender: true });
      },
    },
  };
}
