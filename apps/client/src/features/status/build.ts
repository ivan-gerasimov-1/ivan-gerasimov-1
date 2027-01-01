import { languages } from "../../i18n/locales.ts";
import { version } from "../../../package.json";
import { SECRETS } from "../eggs/types.ts";

export const build = {
	version,
	framework: "Astro",
	analytics: "Umami",
	languages: languages.join(" / ").toUpperCase(),
	secrets: SECRETS.length,
};
