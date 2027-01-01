export const locales = {
	en: { name: "English", ogLocale: "en_US" },
	de: { name: "Deutsch", ogLocale: "de_DE" },
	es: { name: "Español", ogLocale: "es_ES" },
	fr: { name: "Français", ogLocale: "fr_FR" },
	ja: { name: "日本語", ogLocale: "ja_JP" },
	sr: { name: "Српски", ogLocale: "sr_RS" },
	ru: { name: "Русский", ogLocale: "ru_RU" },
	ar: { name: "العربية", ogLocale: "ar_SA" },
} as const;

export type TLocale = keyof typeof locales;
export const defaultLocale = "en" satisfies TLocale;
export const languages = Object.keys(locales) as TLocale[];

export function alternatives(locale: TLocale) {
	return languages.filter((language) => language !== locale);
}
