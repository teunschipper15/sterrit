import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Eén Markdown-bestand per editie in src/content/edities/ (bijv. 2024.md).
// De bestandsnaam wordt het id ("2024") en daarmee ook de URL: /archief/2024
const edities = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/edities' }),
  // `image` is een hulpfunctie van Astro: het pad wordt gecontroleerd en de
  // foto wordt bij het bouwen geoptimaliseerd (WebP, juiste afmetingen).
  schema: ({ image }) =>
    z.object({
      jaar: z.number().int(),
      datum: z.coerce.date(),
      thema: z.string().optional(),
      omslag: image(),
      omslagAlt: z.string().optional(),
      uitslag: z
        .array(
          z.object({
            plaats: z.number().int().positive(),
            team: z.string(),
            punten: z.number().optional(), // leeg laten als alleen de volgorde bekend is
          }),
        )
        .default([]),
      fotos: z
        .array(
          z.object({
            src: image(),
            alt: z.string().optional(),
          }),
        )
        .default([]),
      // Pad relatief aan public/, bijv. "boekjes/2024-routeboekje.pdf"
      boekje: z.string().optional(),
      albumUrl: z.url().optional(),
      concept: z.boolean().default(false),
    }),
});

export const collections = { edities };
