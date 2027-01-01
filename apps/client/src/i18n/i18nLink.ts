import { ELocale, type TLocale } from "#app/i18n/types.ts";

export function resolveLocale(locale?: string) {
	return locale === ELocale.Russian ? ELocale.Russian : ELocale.English;
}

export function createI18nLink(baseLink: string, locale: TLocale) {
	if (locale === ELocale.English) {
		return baseLink;
	}

	if (baseLink === "/") {
		return `/${locale}`;
	}

	return `/${locale}${baseLink}`;
}
