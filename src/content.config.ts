import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/** Chapters of the documentation: en/manual/layers.md and pl/manual/layers.md are the same chapter. */
const docs = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/docs' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    /** A picture above the text, see Chapter.astro */
    picture: z.enum(['window', 'room', 'plan', 'blocks', 'sheet', 'holes']).optional(),
  }),
});
export const collections = { docs };
