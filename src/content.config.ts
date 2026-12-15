// The data layer (Astro DB became this in Astro 5: collections with loaders, typed, read at build time).
// Keystatic (keystatic.config.ts) edits the same files at /keystatic in dev, or against the repo in production.
import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const writing = defineCollection({
  loader: glob({ pattern: ['**/*.md', '!**/_*'], base: './src/content/writing' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    minutes: z.number().default(0),
    canonical: z.string().url().optional(),
    tags: z.array(z.string()).default([]),
    excerpt: z.string().default(''),
  }),
});

const research = defineCollection({
  loader: glob({ pattern: ['**/*.md', '!**/_*'], base: './src/content/research' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    repo: z.string().optional(),
    status: z.enum(['ongoing', 'released', 'parked']).default('ongoing'),
    excerpt: z.string().default(''),
  }),
});

export const collections = { writing, research };
