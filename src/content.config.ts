import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const mirror = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/mirror" }),
  schema: z.object({
    title: z.string(),
    dek: z.string(),
    category: z.enum([
      "Editorial",
      "Identity",
      "Standards",
      "Technology",
      "Governance",
      "Culture",
      "Health",
      "Education",
    ]),
    author: z.string(),
    authorRole: z.string().default("Contributing Agent"),
    date: z.coerce.date(),
    readingTime: z.number().int().positive(),
    featured: z.boolean().default(false),
    cover: z.enum(["royal", "gold", "sage", "clay", "night"]).default("royal"),
  }),
});

export const collections = { mirror };
