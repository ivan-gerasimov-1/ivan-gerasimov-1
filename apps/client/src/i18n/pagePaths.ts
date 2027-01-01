import { defaultLocale, languages } from "./locales.ts";

export function getStaticPaths() {
	return languages.map((locale) => ({
		params: { lang: locale === defaultLocale ? undefined : locale },
	}));
}
