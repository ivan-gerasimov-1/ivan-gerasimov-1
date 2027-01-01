import type { TLocale } from "#app/i18n/types.ts";
import { labelsByLocale } from "./content.ts";
import { EGG_ACTIONS, MATRIX_KEYWORD, type TEggAction } from "./types.ts";

export function eggActions(locale: TLocale) {
	let labels = labelsByLocale[locale];
	let descriptions: Record<TEggAction, { label: string; keyword?: string }> = {
		surprise: { label: labels.surprise },
		fact: { label: labels.lucky },
		css: { label: labels.disableCss + " · Esc" },
		matrix: { label: "Matrix", keyword: MATRIX_KEYWORD },
	};
	return EGG_ACTIONS.map((id) => ({ id, ...descriptions[id] }));
}
