import { glob } from "astro/loaders";
import { defineCollection } from "astro:content";
import { z } from "astro/zod";
import { LOCALES } from "./i18n/config";

const blog = defineCollection({
	// Load Markdown and MDX files in the `src/content/blog/` directory.
	loader: glob({ base: "./src/content/blog", pattern: "**/*.{md,mdx}" }),
	// Type-check frontmatter using a schema
	schema: ({ image }) =>
		z.object({
			locale: z.enum(LOCALES),
			translationKey: z
				.string()
				.trim()
				.min(1)
				.regex(
					/^[a-z0-9]+(?:-[a-z0-9]+)*$/,
					"Use lowercase kebab-case for translationKey.",
				),
			title: z.string(),
			description: z.string(),
			// Transform string to Date object
			pubDate: z.coerce.date(),
			updatedDate: z.coerce.date().optional(),
			heroImage: image().optional(),
		}),
});

export const collections = { blog };
