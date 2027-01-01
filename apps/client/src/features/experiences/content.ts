import type { TLocale } from "#app/i18n/types.ts";

export const labelsByLocale = {
	en: {
		timeMachine: "Time machine",
		fullCv: "Full CV",
	},
	ru: {
		timeMachine: "Машина времени",
		fullCv: "Полное резюме",
	},
} satisfies Record<TLocale, Record<string, string>>;
