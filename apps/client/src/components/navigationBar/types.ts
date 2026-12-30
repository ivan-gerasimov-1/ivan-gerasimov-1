import type { TNavigationBarI18nKeys } from "#app/i18n/navigationBar/types.ts";

export type TLink = {
	id: string;
	url: string;
	label: TNavigationBarI18nKeys;
} & (
	| { type: "icon"; icon: "home" }
	| { type: "text" }
);
