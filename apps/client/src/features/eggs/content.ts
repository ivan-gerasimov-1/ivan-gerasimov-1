import type { TLocale } from "#app/i18n/types.ts";

export const labelsByLocale = {
	en: {
		surprise: "Surprise me",
		lucky: "I'm feeling lucky",
		disableCss: "Disable CSS",
		restore: "Restore",
		prismUnlocked: " ✦ Prism theme unlocked!",
	},
	ru: {
		surprise: "Удиви меня",
		lucky: "Мне повезёт",
		disableCss: "Отключить CSS",
		restore: "Вернуться",
		prismUnlocked: " ✦ Открыта тема Prism!",
	},
} satisfies Record<
	TLocale,
	Record<"surprise" | "lucky" | "disableCss" | "restore" | "prismUnlocked", string>
>;
