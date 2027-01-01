import type { TLocale } from "#app/i18n/types.ts";

export const labelsByLocale = {
	en: {
		achievements: "Key Achievements:",
	},
	ru: {
		achievements: "Основные достижения:",
	},
} satisfies Record<TLocale, Record<"achievements", string>>;
