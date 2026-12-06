// @ts-check
import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";

import cloudflare from "@astrojs/cloudflare";

// The Cloudflare adapter starts workerd in dev mode, which requires macOS 13.5+.
// Local development uses Astro's Node dev server; builds still target Cloudflare Workers.
const isDevelopment = process.env.NODE_ENV === "development";

// https://astro.build/config
export default defineConfig({
	site: "https://stella-blog.jackerlun.workers.dev",
	i18n: {
		defaultLocale: "zh",
		locales: ["zh", "en"],
		routing: {
			prefixDefaultLocale: false,
		},
	},
	integrations: [
		mdx(),
		sitemap({
			i18n: {
				defaultLocale: "zh",
				locales: {
					zh: "zh-CN",
					en: "en",
				},
			},
		}),
	],
	adapter: isDevelopment
		? undefined
		: cloudflare({
				imageService: "compile",
				prerenderEnvironment: "node",
			}),
});
