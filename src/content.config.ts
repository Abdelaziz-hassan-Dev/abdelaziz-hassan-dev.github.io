import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/projects' }),
  schema: z.object({
    lang: z.enum(['en', 'tr']).default('en'),
    projectSlug: z.string(),
    order: z.number(),
    title: z.string(),
    meta: z.string(),
    awardBadge: z.string().optional(),
    cardSummary: z.string(),
    cardTechPills: z.array(z.string()),
    leadSummary: z.string(),
    quickSpecs: z.object({
      role: z.string(),
      hardware: z.string(),
      coreStack: z.string(),
      githubUrl: z.string().url(),
      hasDemoAnchor: z.boolean().default(true),
    }),
    heroVisual: z.object({
      src: z.string(),
      alt: z.string(),
      caption: z.string(),
      fit: z.enum(['cover', 'contain']).optional(),
    }),
    nextCaseStudy: z.object({
      slug: z.string(),
      label: z.string(),
    }),
  }),
});

export const collections = { projects };
