# Repository Guidelines

## Project Structure & Module Organization

This is an Astro blog using Markdown/MDX content and Cloudflare Workers deployment.

- `src/pages/`: file-based routes, including `index.astro`, `blog/`, `about.astro`, and `rss.xml.js`.
- `src/components/` and `src/layouts/`: reusable Astro UI and page layouts.
- `src/content/blog/`: posts written as `.md` or `.mdx`; frontmatter is validated in `src/content.config.ts`.
- `src/styles/global.css`, `src/consts.ts`: shared styles and site-wide constants.
- `public/`: static assets served from the site root, such as images and fonts.
- `astro.config.mjs`, `wrangler.json`: Astro integrations and Cloudflare deployment settings.

## Build, Test, and Development Commands

Use Node.js 22 or newer and npm; keep `package-lock.json` updated when dependencies change.

```bash
npm install          # Install dependencies
npm run dev          # Start the local site at localhost:4321
npm run build        # Build the production site into dist/
npm run preview      # Build and preview with Wrangler
npm run check        # Build, type-check, and perform a Wrangler dry run
npm run deploy       # Deploy to Cloudflare Workers
npm run cf-typegen   # Regenerate worker-configuration.d.ts
```

Run `npm run build` before submitting changes. Use `npm run check` when deployment configuration or generated Worker types change.

On macOS versions older than 13.5, use `npm run dev` for local development. Wrangler/`workerd` commands such as `npm run preview` require a supported OS or a Linux DevContainer.

## Coding Style & Naming Conventions

Follow the existing local style: use tabs in Astro, TypeScript, and CSS files, and keep Markdown readable with short paragraphs. No ESLint, Prettier, or equivalent formatter is configured, so preserve surrounding formatting rather than introducing a new style pass.

Use PascalCase for components and layouts (`BlogPost.astro`), lowercase route filenames (`about.astro`), and kebab-case for content slugs (`first-post.md`). Place shared values in `src/consts.ts` instead of duplicating them across pages.

## Testing Guidelines

There is currently no automated test framework or coverage requirement. Validate content changes by building the site and checking affected routes, especially `/blog`, individual posts, and `/rss.xml`. Frontmatter must match the schema in `src/content.config.ts`; run `npm run build` to catch validation failures.

## Commit & Pull Request Guidelines

Git history currently contains a single commit, `source repo import`, so no detailed convention is established. Use concise imperative subjects, for example `docs: add repository guidelines`, and keep commits focused.

Pull requests should explain the change, list validation commands run, and link relevant issues. Include screenshots for visible UI changes and call out modifications to deployment settings, dependencies, or generated Worker types. Do not commit secrets or `.dev.vars` files.
