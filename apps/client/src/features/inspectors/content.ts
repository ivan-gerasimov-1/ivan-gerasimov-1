import type { TLocale } from "#app/i18n/types.ts";

export const labelsByLocale = {
	en: {
		layer: "Layer",
		exit: "Exit",
	},
	ru: {
		layer: "Слой",
		exit: "Выйти",
	},
} satisfies Record<TLocale, Record<"layer" | "exit", string>>;
