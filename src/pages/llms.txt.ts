/**
 * llms.txt, from the text in src/data/llms.template.txt (edit the wording there).
 * Built rather than copied from public/ so the Newburyport address is the same
 * one every page prints (newburyportStreet in src/data/locations.ts).
 */
import type { APIRoute } from 'astro';
import { newburyportStreet } from '../data/locations';
import template from '../data/llms.template.txt?raw';

export const GET: APIRoute = () =>
  new Response(template.replaceAll('{{NEWBURYPORT_STREET}}', newburyportStreet), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
