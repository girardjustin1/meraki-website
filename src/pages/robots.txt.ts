/**
 * robots.txt, built from the settings in src/config/launch.mjs.
 * Indexing is controlled by the noindex tag (the launch switch), not here:
 * a page blocked in robots.txt can't be crawled, so its noindex would never be seen.
 */
import type { APIRoute } from 'astro';
import { AI_CRAWLER_POLICY, AI_CRAWLERS } from '../config/launch.mjs';

export const GET: APIRoute = ({ site }) => {
  const sitemap = new URL(`${import.meta.env.BASE_URL.replace(/\/?$/, '/')}sitemap-index.xml`, site).toString();
  // TEMPORARY (Dec 19, 2026): old Wix addresses, so Google recrawls them and sees the redirects.
  // Remove this line and public/sitemap-legacy.xml around Jan 30, 2027.
  const legacySitemap = new URL(`${import.meta.env.BASE_URL.replace(/\/?$/, '/')}sitemap-legacy.xml`, site).toString();
  const block = AI_CRAWLER_POLICY === 'block';
  const body = [
    '# Meraki Spa',
    block ? '# The AI crawlers listed below are not allowed.' : '# AI crawlers are allowed.',
    '',
    'User-agent: *',
    'Allow: /',
    '',
    ...(block ? [AI_CRAWLERS.map((agent) => `User-agent: ${agent}\nDisallow: /`).join('\n\n'), ''] : []),
    `Sitemap: ${sitemap}`,
    `Sitemap: ${legacySitemap}`,
    '',
  ].join('\n');
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
