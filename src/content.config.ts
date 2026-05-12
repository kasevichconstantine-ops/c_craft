import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

// Schema проекта. Парные файлы:
//   src/content/projects/<slug>.ru.md
//   src/content/projects/<slug>.en.md  (опционально, на потом)
const projects = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/projects" }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      client: z.string().optional(),
      role: z.string().optional(),
      year: z.number().optional(),
      cover: image().optional(),
      tags: z.array(z.string()).default([]),
      summary: z.string().optional(),
      locale: z.enum(["ru", "en"]).default("ru"),
      draft: z.boolean().default(false),
      order: z.number().optional(),
    }),
});

export const collections = { projects };
