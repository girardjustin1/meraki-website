/**
 * llms.txt, from the text in src/data/llms.template.txt (edit the wording there).
 * Built rather than copied from public/ so the Newburyport address is the same
 * one every page prints (newburyportStreet in src/data/locations.ts), and so the
 * Journal section lists the articles that are published today, and no others.
 */
import type { APIRoute } from 'astro';
import { newburyportStreet } from '../data/locations';
import template from '../data/llms.template.txt?raw';
import { getLiveArticles } from '../lib/journal';

export const GET: APIRoute = async () => {
  const articles = await getLiveArticles();
  // Each line is the article's own title (without the accent marks) and description, so nothing here is written twice.
  const journal = articles.length ? `## Journal\n${articles.map((a) => `- [${a.title.replaceAll('*', '')}](/journal/${a.slug}/): ${a.description}`).join('\n')}\n\n` : '';
  const text = template.replaceAll('{{NEWBURYPORT_STREET}}', newburyportStreet).replace('{{JOURNAL_SECTION}}', journal);
  return new Response(text, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
