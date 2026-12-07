import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { images } from './data/images';
import { journalCategories } from './journal/types';

const journal = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/journal' }),
  schema: z.object({
    title: z.string(),
    /** A shorter title for the browser tab and search results, when the headline is over the 47 characters that fit before " | Meraki Spa". Optional. */
    searchTitle: z.string().max(47).optional(),
    description: z.string().max(170),
    category: z.enum(journalCategories),
    published: z.string(),
    updated: z.string().optional(),
    author: z.string().default('Meraki Spa'),
    image: z.enum(Object.keys(images) as [keyof typeof images, ...(keyof typeof images)[]]),
    readingMinutes: z.number().int().positive(),
    draft: z.boolean().default(false),
    relatedServices: z.array(z.string()).default([]),
    /** Four or five one-line points for the "Key takeaways" box. Optional. */
    takeaways: z.array(z.string()).default([]),
    faq: z.array(z.object({ question: z.string(), answer: z.string() })).default([]),
  }),
});

export const collections = { journal };
