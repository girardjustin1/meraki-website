/**
 * llms.txt, from the text in src/data/llms.template.txt (edit the wording there).
 * Built rather than copied from public/ so the Newburyport address is the same
 * one every page prints (newburyportStreet in src/data/locations.ts), and so the
 * Journal section lists the articles that are published today, and no others.
 */
import type { APIRoute } from 'astro';
import { locations, newburyportStreet } from '../data/locations';
import template from '../data/llms.template.txt?raw';
import { getLiveArticles } from '../lib/journal';

export const GET: APIRoute = async () => {
  const articles = await getLiveArticles();
  // Each line is the article's own title (without the accent marks) and description, so nothing here is written twice.
  const journal = articles.length ? `## Journal\n${articles.map((a) => `- [${a.title.replaceAll('*', '')}](/journal/${a.slug}/): ${a.description}`).join('\n')}\n\n` : '';
  // Holiday hours from the same field as the pages, worded like the FAQ hours answer (SEO cleared, Dec 14, 2026).
  const h = locations[0].holidays;
  if (!h || locations.some((l) => JSON.stringify(l.holidays) !== JSON.stringify(h)))
    throw new Error('llms.txt: the salons’ holiday hours differ; word the holiday line per salon.');
  const holidays = `Both close on ${h.closed}, and are open ${h.short}.`;
  const text = template.replaceAll('{{NEWBURYPORT_STREET}}', newburyportStreet).replace('{{JOURNAL_SECTION}}', journal).replace('{{HOLIDAYS}}', holidays);
  return new Response(text, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
