// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import agentPages from './src/integrations/agent-pages.mjs';
import linksPage from './src/integrations/links-page.mjs';
import { readdirSync, readFileSync } from 'node:fs';
import { CAREERS_LIVE, isArticleLive, journalIndexIndexable, resolveLaunch } from './src/config/launch.mjs';
import { serviceHeldBack } from './src/data/servicePageCopy.mjs';

// The launch switch is SITE_ENV; see src/config/launch.mjs. Staging (noindex) unless SITE_ENV=production.
// BASE is the subpath the site is served from: "/" in production, "/meraki-website" for the
// GitHub Pages prototype (set in .github/workflows/pages.yml).
const { siteEnv: SITE_ENV, site: SITE, base: BASE } = resolveLaunch(process.env);
/** Page path without the base, e.g. "/meraki-website/team/" -> "/team/". @param {string} pathname */
const withoutBase = (pathname) => pathname.slice(BASE.replace(/\/$/, '').length) || '/';

// Pages marked noindex stay out of the sitemap: sample team profiles, articles
// that are not published under JOURNAL_LAUNCH, /journal/ while it is thin, and
// journal topics with no published article yet, and job posts the owner has not approved (CAREERS_LIVE).
const journalDir = new URL('./src/content/journal/', import.meta.url);
const articles = readdirSync(journalDir).map((file) => {
  const src = readFileSync(new URL(file, journalDir), 'utf8');
  return {
    slug: file.replace(/\.mdx?$/, ''),
    draft: !isArticleLive(file.replace(/\.mdx?$/, ''), /^draft:\s*true/m.test(src)),
    category: src.match(/^category:\s*'?([^'\n]+?)'?\s*$/m)?.[1] ?? '',
  };
});
/** @param {string} c */
const topicSlug = (c) => c.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-');
const liveTopics = new Set(articles.filter((a) => !a.draft).map((a) => `/journal/topic/${topicSlug(a.category)}/`));
// Single-service pages held back while they have no copy of their own (SERVICE_PAGES_WITHOUT_COPY).
const serviceSlugs = [...readFileSync(new URL('./src/data/services.generated.ts', import.meta.url), 'utf8').matchAll(/"slug": "([^"]+)"/g)].map((m) => m[1]);
const heldServices = new Set(serviceSlugs.filter(serviceHeldBack).map((slug) => `/services/${slug}/`));
// Job posts: a filled role keeps its page (noindex) but leaves the sitemap. Read from src/data/jobs.ts,
// where each job's `open` line follows its `slug` line.
const filledJobs = new Set(
  [...readFileSync(new URL('./src/data/jobs.ts', import.meta.url), 'utf8').matchAll(/slug: '([^']+)',\n\s*open: (true|false)/g)]
    .filter((m) => m[2] === 'false')
    .map((m) => `/careers/${m[1]}/`),
);
/** @param {string} path */
const excluded = (path) =>
  heldServices.has(path) ||
  path === '/team/' ||
  path === '/404/' ||
  path === '/book/' ||
  // The Instagram link page: for people coming from the bio, not for search.
  path.startsWith('/links/') ||
  (path === '/journal/' && !journalIndexIndexable) ||
  articles.some((a) => a.draft && path === `/journal/${a.slug}/`) ||
  (path.startsWith('/journal/topic/') && !liveTopics.has(path)) ||
  (path.startsWith('/careers/') && (!CAREERS_LIVE || filledJobs.has(path)));

export default defineConfig({
  site: SITE,
  base: BASE,
  // OUT_DIR lets scripts/check-launch.mjs build staging and production side by side.
  outDir: process.env.OUT_DIR ?? './dist',
  trailingSlash: 'always',
  integrations: [
    react(),
    mdx(),
    sitemap({ filter: (page) => !excluded(withoutBase(new URL(page).pathname)) }),
    // A Markdown copy of every page in the sitemap, plus /llms-full.txt (src/integrations/agent-pages.mjs).
    agentPages({ include: (path) => !excluded(path), production: SITE_ENV === 'production' }),
    linksPage({ production: SITE_ENV === 'production' }),
  ],
  vite: {
    // Pages and client scripts read the launch switch as import.meta.env.PUBLIC_SITE_ENV.
    define: { 'import.meta.env.PUBLIC_SITE_ENV': JSON.stringify(SITE_ENV) },
    // maplibre-gl loads its worker with a relative URL, which breaks once Vite pre-bundles it.
    optimizeDeps: { exclude: ['maplibre-gl'] },
  },
  build: {
    // The whole stylesheet is ~10 KB, so inline it and skip a render-blocking request.
    inlineStylesheets: 'always',
  },
});
