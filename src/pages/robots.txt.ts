/**
 * robots.txt, built from the settings in src/config/launch.mjs.
 * Indexing is controlled by the noindex tag (the launch switch), not here:
 * a page blocked in robots.txt can't be crawled, so its noindex would never be seen.
 */
import type { APIRoute } from 'astro';
import { AI_CRAWLER_POLICY, AI_CRAWLERS } from '../config/launch.mjs';

export const GET: APIRoute = ({ site }) => {
  const sitemap = new URL(`${import.meta.env.BASE_URL.replace(/\/?$/, '/')}sitemap-index.xml`, site).toString();
  const aiRules =
    AI_CRAWLER_POLICY === 'block'
      ? AI_CRAWLERS.map((agent) => `User-agent: ${agent}\nDisallow: /`).join('\n\n')
      : `# AI crawlers (${AI_CRAWLERS.join(', ')}) are allowed, like everyone else.`;
  const body = [
    '# Meraki Spa',
    `# AI crawler policy: ${AI_CRAWLER_POLICY.toUpperCase()}. Set in src/config/launch.mjs (AI_CRAWLER_POLICY); awaiting Meraki's decision.`,
    '',
    'User-agent: *',
    'Allow: /',
    '',
    aiRules,
    '',
    `Sitemap: ${sitemap}`,
    '',
  ].join('\n');
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
