import type { TLocale } from "./types.ts";

export const ui = {
	en: {
		close: "Close",
		copyEmail: "Copy email",
		changelog: "Changelog",
		appearance: "Appearance",
		copied: "Copied ✓",
		copyManually: "Please copy manually",
		achievement: "Achievement",
		offline: "You're offline. This site still works. That's my thing.",
		dependencies: "Dependencies",
	},
	sr: {
		close: "Затвори",
		copyEmail: "Копирај имејл адресу",
		changelog: "Историја измена",
		appearance: "Изглед",
		copied: "Копирано ✓",
		copyManually: "Копирај адресу ручно",
		achievement: "Достигнуће",
		offline: "Нема интернета. Сајт и даље ради. То ми је специјалност.",
		dependencies: "Зависности",
	},
	ru: {
		close: "Закрыть",
		copyEmail: "Скопировать почту",
		changelog: "История изменений",
		appearance: "Оформление",
		copied: "Скопировано ✓",
		copyManually: "Скопируй адрес вручную",
		achievement: "Достижение",
		offline: "Нет сети. Сайт доступен офлайн. Это моя специальность.",
		dependencies: "Зависимости",
	},
} satisfies Record<
	TLocale,
	Record<
		| "close"
		| "copyEmail"
		| "changelog"
		| "appearance"
		| "copied"
		| "copyManually"
		| "achievement"
		| "offline"
		| "dependencies",
		string
	>
>;
