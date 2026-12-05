import { defineCollection, reference } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const localized = z.object({ en: z.string(), es: z.string() });

export const categories = [
  'painting',
  'sculpture',
  'papier-mache',
  'metal-art',
  'furniture',
  'wood-fish',
  'jewelry',
  'accessories',
  'books',
] as const;

export const origins = ['Haiti', 'Dominican Republic'] as const;

const artists = defineCollection({
  loader: glob({ pattern: '*.yaml', base: './src/content/artists' }),
  schema: z.object({
    name: z.string(),
    origin: z.enum(origins).optional(),
    discipline: localized,
    bio: localized,
    isCollective: z.boolean().default(false),
  }),
});

const works = defineCollection({
  loader: glob({ pattern: '*.yaml', base: './src/content/works' }),
  schema: z.object({
    title: localized,
    artist: reference('artists').optional(),
    category: z.enum(categories),
    origin: z.enum(origins).optional(),
    year: z.number().int().optional(),
    medium: localized.optional(),
    dimensions: z
      .object({
        w: z.number(),
        h: z.number(),
        d: z.number().optional(),
        unit: z.enum(['cm', 'in']).default('cm'),
      })
      .optional(),
    text: localized,
    /** Shown in the placeholder until a photo exists, e.g. "3/4" */
    ratio: z
      .string()
      .regex(/^\d+\/\d+$/)
      .default('3/4'),
    alt: localized.optional(),
    price: z.number().optional(),
    currency: z.string().default('USD'),
    priceOnRequest: z.boolean().default(true),
    status: z.enum(['available', 'reserved', 'sold']).default('available'),
    sku: z.string(),
    /** Date the work came into the gallery (YYYY-MM-DD). The landing page wall shows the newest. */
    added: z.coerce.date().optional(),
    order: z.number().int(),
    featured: z.boolean().default(false),
  }),
});

export const collections = { artists, works };
