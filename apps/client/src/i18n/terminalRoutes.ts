import { languages } from "./locales.ts";
import { createI18nLink } from "./i18nLink.ts";

const pages = ["home", "cv", "coffee", "status", "help"] as const;
export type TerminalPage = (typeof pages)[number];

export const terminalRoutes = new Map(
	languages.flatMap((lang) =>
		pages.flatMap((page) => {
			let path = createI18nLink(page === "home" ? "/" : "/" + page, lang);
			let paths = path === "/" ? [path] : [path, path + "/"];
			return paths.map((url) => [url, { lang, page }] as const);
		}),
	),
);
