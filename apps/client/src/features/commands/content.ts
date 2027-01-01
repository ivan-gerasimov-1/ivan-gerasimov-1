import type { TLocale } from "#app/i18n/types.ts";

export const labelsByLocale = {
	en: {
		commands: "Commands",
		search: "Find a command…",
		viewJson: "View as JSON",
		production: "Enable production mode",
		developerMode: "Developer mode",
		noMatches: "No matches",
		copyFailed: "Copy failed",
	},
	ru: {
		commands: "Команды",
		search: "Найти команду…",
		viewJson: "Посмотреть JSON",
		production: "Обычный режим",
		developerMode: "Режим разработчика",
		noMatches: "Ничего не найдено",
		copyFailed: "Не удалось скопировать",
	},
} satisfies Record<
	TLocale,
	Record<
		| "commands"
		| "search"
		| "viewJson"
		| "production"
		| "developerMode"
		| "noMatches"
		| "copyFailed",
		string
	>
>;
