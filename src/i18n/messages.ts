import type { Locale } from "./config";

export interface Messages {
	siteTitle: string;
	siteDescription: string;
	navHome: string;
	navBlog: string;
	navAbout: string;
	githubRepository: string;
	languageSwitch: string;
	switchToDarkTheme: string;
	switchToLightTheme: string;
	lastUpdatedOn: string;
	postListLabel: string;
	noPostsTitle: string;
	noPostsDescription: string;
	quotedContentNotice: string;
	aboutTitle: string;
	aboutDescription: string;
	aboutBody: readonly string[];
}

export const MESSAGES = {
	zh: {
		siteTitle: "「星塔」动态",
		siteDescription: "游戏「星塔旅人」动态",
		navHome: "首页",
		navBlog: "帖子",
		navAbout: "关于",
		githubRepository: "前往 GitHub 仓库",
		languageSwitch: "切换语言",
		switchToDarkTheme: "切换到深色主题",
		switchToLightTheme: "切换到浅色主题",
		lastUpdatedOn: "最后更新于",
		postListLabel: "帖子列表",
		noPostsTitle: "暂无帖子",
		noPostsDescription: "新帖子发布后会显示在这里。",
		quotedContentNotice: "引用内容版权归原出处所有",
		aboutTitle: "声明",
		aboutDescription: "本站内容来源与版权声明",
		aboutBody: [
			"本站所引用的《星塔旅人》（Stella Sora）游戏动态内容，均来源于 Yostar 官方渠道，所有官方动态、文字、图片、标识等内容的著作权及相关权利，均归 Yostar 所有。引用目的仅限于个人非商业性的信息分享、资讯汇总或评论评述，旨在了解游戏最新动态。",
		],
	},
	en: {
		siteTitle: "[StellaSora] Updates",
		siteDescription: "Updates for [StellaSora]",
		navHome: "Home",
		navBlog: "Posts",
		navAbout: "About",
		githubRepository: "Go to GitHub repository",
		languageSwitch: "Switch language",
		switchToDarkTheme: "Switch to dark theme",
		switchToLightTheme: "Switch to light theme",
		lastUpdatedOn: "Last updated on",
		postListLabel: "Post list",
		noPostsTitle: "No posts yet",
		noPostsDescription: "Posts will appear here when they are published.",
		quotedContentNotice: "Copyright in quoted material belongs to its original source",
		aboutTitle: "Site Notice",
		aboutDescription: "Content sources and copyright notice",
		aboutBody: [
			"The content regarding the game \"StellaSora\" featured on this site is sourced from official Yostar channels. All copyrights and related rights to this official content—including text, images, logos, and other materials—belong exclusively to Yostar. Such content is cited solely for personal, non-commercial purposes, such as sharing information, aggregating news, or providing commentary, with the intent of keeping informed about the latest activity in the game.",
		],
	},
} as const satisfies Record<Locale, Messages>;

export function getMessages(locale: Locale) {
	return MESSAGES[locale];
}
