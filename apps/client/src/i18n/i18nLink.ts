import { defaultLocale, languages, type TLocale } from "./locales.ts";

export function resolveLocale(locale?: string): TLocale {
	return languages.find((language) => language === locale) ?? defaultLocale;
}

export function createI18nLink(baseLink: string, locale: TLocale) {
	if (locale === defaultLocale) return baseLink;
	return "/" + locale + (baseLink === "/" ? "" : baseLink);
}

export function pagePath(pathname: string) {
	let path = pathname.replace(/\/$/, "");
	let locale = resolveLocale(path.split("/")[1]);
	return (locale === defaultLocale ? path : path.slice(locale.length + 1)) || "/";
}
