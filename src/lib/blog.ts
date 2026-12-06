import { getCollection, type CollectionEntry } from "astro:content";
import {
	LOCALES,
	type Locale,
	localizePath,
} from "../i18n/config";

export type BlogPost = CollectionEntry<"blog">;

let allPostsPromise: Promise<BlogPost[]> | undefined;

function validateTranslations(posts: BlogPost[]) {
	const translations = new Map<string, BlogPost>();

	for (const post of posts) {
		const key = `${post.data.locale}:${post.data.translationKey}`;
		const existing = translations.get(key);

		if (existing) {
			throw new Error(
				`Duplicate translation key "${post.data.translationKey}" for locale "${post.data.locale}" in "${existing.id}" and "${post.id}".`,
			);
		}

		translations.set(key, post);
	}
}

export function getAllBlogPosts() {
	allPostsPromise ??= getCollection("blog").then((posts) => {
		validateTranslations(posts);
		return posts;
	});

	return allPostsPromise;
}

function sortByPublicationDate(posts: BlogPost[]) {
	return posts.sort(
		(a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf(),
	);
}

export async function getBlogPosts(locale: Locale) {
	const posts = (await getAllBlogPosts()).filter(
		(post) => post.data.locale === locale,
	);
	return sortByPublicationDate(posts);
}

export async function getLatestBlogPost(locale: Locale) {
	const posts = await getBlogPosts(locale);
	return posts[0];
}

export function getPostSlug(post: BlogPost) {
	const localePrefix = `${post.data.locale}/`;

	if (!post.id.startsWith(localePrefix)) {
		throw new Error(
			`Post "${post.id}" must be stored under "src/content/blog/${post.data.locale}/".`,
		);
	}

	const slug = post.id.slice(localePrefix.length);

	if (!slug) {
		throw new Error(`Post "${post.id}" does not have a valid slug.`);
	}

	return slug;
}

export function getPostPath(post: BlogPost) {
	return localizePath(post.data.locale, `/blog/${getPostSlug(post)}/`);
}

export async function getPostTranslations(post: BlogPost) {
	const posts = await getAllBlogPosts();
	const translations = {} as Partial<Record<Locale, BlogPost>>;

	for (const candidate of posts) {
		if (candidate.data.translationKey === post.data.translationKey) {
			translations[candidate.data.locale] = candidate;
		}
	}

	return translations;
}

export async function getPostLanguagePaths(
	post: BlogPost,
	fallbackPath = "/blog/",
) {
	const translations = await getPostTranslations(post);

	return Object.fromEntries(
		LOCALES.map((locale) => [
			locale,
			translations[locale]
				? getPostPath(translations[locale])
				: localizePath(locale, fallbackPath),
		]),
	) as Record<Locale, string>;
}

export async function getPostAlternatePaths(post: BlogPost) {
	const translations = await getPostTranslations(post);
	const paths: Partial<Record<Locale, string>> = {};

	for (const locale of LOCALES) {
		const translatedPost = translations[locale];

		if (translatedPost) {
			paths[locale] = getPostPath(translatedPost);
		}
	}

	return paths;
}
