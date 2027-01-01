import type { TLocale } from "#app/i18n/types.ts";

export const labelsByLocale = {
	en: {
		layer: "Layer",
		exit: "Exit",
	},
	ar: {
		layer: "الطبقة",
		exit: "خروج",
	},
	ja: {
		layer: "レイヤー",
		exit: "終了",
	},
	es: {
		layer: "Capa",
		exit: "Salir",
	},
	de: {
		layer: "Ebene",
		exit: "Beenden",
	},
	fr: {
		layer: "Couche",
		exit: "Quitter",
	},
	sr: {
		layer: "Слој",
		exit: "Изађи",
	},
	ru: {
		layer: "Слой",
		exit: "Выйти",
	},
} satisfies Record<TLocale, Record<"layer" | "exit", string>>;
