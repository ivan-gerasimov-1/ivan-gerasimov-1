import type { TLocale } from "#app/i18n/types.ts";

export const labelsByLocale = {
	en: {
		achievements: "Key Achievements:",
	},
	es: {
		achievements: "Principales logros:",
	},
	de: {
		achievements: "Wichtigste Erfolge:",
	},
	fr: {
		achievements: "Principales réalisations :",
	},
	sr: {
		achievements: "Кључна достигнућа:",
	},
	ru: {
		achievements: "Основные достижения:",
	},
} satisfies Record<TLocale, Record<"achievements", string>>;
