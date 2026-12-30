import type { TLocale } from "#app/i18n/types.ts";

export function resolveLocale(locale?: string): TLocale {
	return locale === "ru" ? "ru" : "en";
}

export function createI18nLink(baseLink: string, locale: TLocale) {
	if (locale === "en") {
		return baseLink;
	}

	if (baseLink === "/") {
		return `/${locale}`;
	}

	return `/${locale}${baseLink}`;
}
