import type { TLocale } from "#app/i18n/types.ts";
import type { Badge } from "./achievements.ts";
import type { build } from "./build.ts";

export const statusContent = {
	en: {
		fields: {
			version: "version",
			framework: "framework",
			analytics: "analytics",
			languages: "languages",
			secrets: "secrets",
		},
		hints: {
			status: "Open status",
			cv: "Visit the CV",
			changelog: "Read the changelog",
			mom: "Try Mom Mode",
			inspect: "Enable developer mode",
			theme: "Pick a theme",
			offline: "Visit offline",
			eggs: "Find every surprise",
			terminal: "Try curl gerasimov.dev",
		},
		coffee: "Unlock code for ",
		title: "Site status",
		home: "Home",
		network: "Browser network",
		achievements: "Achievements",
		progress: "Progress stays in this browser.",
		code: "Code",
		secret: "Secret code",
		unlock: "Unlock",
		failure: "Try again",
	},
	ru: {
		fields: {
			version: "Версия",
			framework: "Фреймворк",
			analytics: "Аналитика",
			languages: "Языки",
			secrets: "Пасхалки",
		},
		hints: {
			status: "Открыть статус",
			cv: "Открыть резюме",
			changelog: "Заглянуть в историю изменений",
			mom: "Включить режим для мамы",
			inspect: "Включить режим разработчика",
			theme: "Выбрать тему",
			offline: "Открыть сайт без сети",
			eggs: "Найти все пасхалки",
			terminal: "Попробовать curl gerasimov.dev",
		},
		coffee: "Код для коллекции на ",
		title: "Статус сайта",
		home: "На главную",
		network: "Сеть браузера",
		achievements: "Достижения",
		progress: "Прогресс хранится только в этом браузере.",
		code: "Код",
		secret: "Секретный код",
		unlock: "Проверить",
		failure: "Не тот код",
	},
} satisfies Record<
	TLocale,
	{ fields: Record<keyof typeof build, string>; hints: Record<Badge, string> } & Record<
		| "title"
		| "achievements"
		| "home"
		| "network"
		| "progress"
		| "code"
		| "secret"
		| "unlock"
		| "failure"
		| "coffee",
		string
	>
>;
