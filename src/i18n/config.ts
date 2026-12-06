export const LOCALES = ["zh", "en"] as const;

export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "zh";

export const LOCALE_CONFIG = {
	zh: {
		label: "中文",
		htmlLang: "zh-CN",
		dateLocale: "zh-CN",
		ogLocale: "zh_CN",
	},
	en: {
		label: "English",
		htmlLang: "en",
		dateLocale: "en-US",
		ogLocale: "en_US",
	},
} as const satisfies Record<
	Locale,
	{
		label: string;
		htmlLang: string;
		dateLocale: string;
		ogLocale: string;
	}
>;

export function isLocale(value: string): value is Locale {
	return (LOCALES as readonly string[]).includes(value);
}

function normalizePagePath(path: string) {
	const normalized = `/${path}`.replace(/\/+/g, "/");
	return normalized === "/" ? normalized : `${normalized.replace(/\/+$/, "")}/`;
}

export function localizePath(locale: Locale, path = "/") {
	const normalized = normalizePagePath(path);

	if (locale === DEFAULT_LOCALE) {
		return normalized;
	}

	return normalized === "/" ? `/${locale}/` : `/${locale}${normalized}`;
}

export function stripLocaleFromPath(locale: Locale, pathname: string) {
	const normalized =
		pathname === "/" ? "/" : `/${pathname}`.replace(/\/+/g, "/").replace(/\/+$/, "");

	if (
		locale !== DEFAULT_LOCALE &&
		(normalized === `/${locale}` || normalized.startsWith(`/${locale}/`))
	) {
		const stripped = normalized.slice(locale.length + 1);
		return stripped || "/";
	}

	return normalized;
}

export function getLocalePaths(path = "/") {
	return Object.fromEntries(
		LOCALES.map((locale) => [locale, localizePath(locale, path)]),
	) as Record<Locale, string>;
}
