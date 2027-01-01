import { version } from "../../../package.json";
import { SECRETS } from "../eggs/types.ts";

export const build = {
	version,
	framework: "Astro",
	analytics: "Umami",
	languages: "EN / RU",
	secrets: SECRETS.length,
};
