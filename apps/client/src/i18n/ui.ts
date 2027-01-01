import type { TLocale } from "./types.ts";

export const ui = {
	en: {
		close: "Close",
		copyEmail: "Copy email",
		changelog: "Changelog",
		appearance: "Appearance",
		copied: "Copied ✓",
		copyManually: "Please copy manually",
		language: "English",
		offline: "You're offline. This site still works. That's my thing.",
		dependencies: "Dependencies",
	},
	ru: {
		close: "Закрыть",
		copyEmail: "Скопировать почту",
		changelog: "История изменений",
		appearance: "Оформление",
		copied: "Скопировано ✓",
		copyManually: "Скопируй адрес вручную",
		language: "Русский",
		offline: "Нет сети. Сайт доступен офлайн. Это моя специальность.",
		dependencies: "Зависимости",
	},
} satisfies Record<TLocale, Record<string, string>>;
