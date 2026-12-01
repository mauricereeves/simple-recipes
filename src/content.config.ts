import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { MEASUREMENT_UNITS } from './types/Recipe';

// YAML reads an unquoted 2026-11-30 as a Date but a quoted one as a string.
// Accept either and normalise to the 'YYYY-MM-DD' string the site expects.
const isoDate = z
  .union([z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Use YYYY-MM-DD'), z.date()])
  .transform((v) => (v instanceof Date ? v.toISOString().slice(0, 10) : v));

// Recipes live as one YAML file per recipe in src/content/recipes/.
// The file name (without extension) is the recipe id and URL slug.
// These files are edited through Keystatic (see keystatic.config.ts).
const recipes = defineCollection({
  loader: glob({ pattern: '**/*.yaml', base: './src/content/recipes' }),
  schema: z.object({
    title: z.string().min(1),
    tags: z.array(z.string().min(1)).default([]),
    author: z.string().min(1),
    createdDate: isoDate,
    lastUpdatedDate: isoDate.nullish().transform((v) => v ?? undefined),
    prepTimeMinutes: z.number().int().nonnegative(),
    cookTimeMinutes: z.number().int().nonnegative(),
    servings: z.number().int().positive(),
    ingredients: z.array(
      z.object({
        name: z.string().min(1),
        amount: z.number().positive().nullish().transform((v) => v ?? undefined),
        unit: z.enum(MEASUREMENT_UNITS).or(z.literal('')).nullish().transform((v) => v || undefined),
        notes: z.string().nullish().transform((v) => v || undefined),
      })
    ),
    prepInstructions: z.array(z.string().min(1)).default([]),
    cookingInstructions: z.array(z.string().min(1)).default([]),
    additionalNotes: z.string().nullish().transform((v) => v || undefined),
  }),
});

export const collections = { recipes };
