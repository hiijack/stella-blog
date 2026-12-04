# TODO

## Add English and Chinese i18n

### Decisions

- [ ] Keep English at the existing root URLs.
- [ ] Add Chinese under `/zh/`.
- [ ] Use `en` as the default locale.
- [ ] Require translated blog posts to use the same slug when possible.
- [ ] Decide how to handle links where a Chinese translation does not exist.

### Astro configuration

- [ ] Configure Astro i18n with `locales: ['en', 'zh']`.
- [ ] Set `defaultLocale: 'en'`.
- [ ] Set `routing.prefixDefaultLocale` to `false`.
- [ ] Verify Astro's locale URL helpers work for both locales.

### Content structure

- [ ] Move existing English posts to `src/content/blog/en/`.
- [ ] Create `src/content/blog/zh/` for Chinese posts.
- [ ] Keep matching English and Chinese posts on the same slug where practical.
- [ ] Decide whether to add a `translationKey` field for posts with different slugs.
- [ ] Add Chinese translations for the existing sample posts or replace them with real content.

### Shared blog data

- [ ] Add a shared locale type, for example `type Locale = 'en' | 'zh'`.
- [ ] Add a helper that returns posts filtered by locale.
- [ ] Normalize content collection IDs into public slugs without the locale directory.
- [ ] Add a helper that returns the latest post for a locale.
- [ ] Add a helper that finds the translated version of a post.

### UI translations

- [ ] Create an i18n UI dictionary under `src/i18n/`.
- [ ] Translate navigation labels: Home, Blog, About.
- [ ] Translate footer text.
- [ ] Translate blog listing labels and empty-state text.
- [ ] Translate article metadata such as "Last updated on".
- [ ] Add localized site titles and descriptions.
- [ ] Remove hardcoded UI strings from shared Astro components.

### Routes and page structure

- [ ] Keep the current English pages at `/`, `/blog/`, `/about/`, and `/blog/[slug]/`.
- [ ] Add Chinese pages at `/zh/`, `/zh/blog/`, `/zh/about/`, and `/zh/blog/[slug]/`.
- [ ] Extract shared homepage rendering into a locale-aware component.
- [ ] Extract shared blog listing rendering into a locale-aware component.
- [ ] Extract shared article page rendering into a locale-aware component.
- [ ] Make the homepage show the latest post for the active locale.

### Locale-aware components

- [ ] Add a `locale` prop to the header.
- [ ] Add a language switcher to the header.
- [ ] Preserve the equivalent article when switching languages.
- [ ] Fall back to the locale's blog or homepage when no translation exists.
- [ ] Add a `locale` prop to the footer.
- [ ] Add a `locale` prop to the date component.
- [ ] Format English dates with `en-US` and Chinese dates with `zh-CN`.
- [ ] Set `<html lang="en">` for English and `<html lang="zh-CN">` for Chinese.

### Metadata and feeds

- [ ] Add localized page titles and descriptions.
- [ ] Add `hreflang` alternate links for translated pages.
- [ ] Add an English RSS feed at `/rss.xml`.
- [ ] Add a Chinese RSS feed at `/zh/rss.xml`.
- [ ] Confirm both locales appear in the generated sitemap.

### Validation

- [ ] Run `npm run build`.
- [ ] Check `/` and `/blog/` for English content.
- [ ] Check `/zh/` and `/zh/blog/` for Chinese content.
- [ ] Check translated article routes and language switching.
- [ ] Check light/dark mode on both locales.
- [ ] Check mobile layouts and the language switcher.
- [ ] Check RSS and sitemap output.
