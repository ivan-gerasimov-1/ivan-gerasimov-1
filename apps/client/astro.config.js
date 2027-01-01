// @ts-check
import { renameSync, writeFileSync } from "node:fs";
import { alternatives, defaultLocale, languages } from "./src/i18n/locales.ts";
import { terminalRoutes } from "./src/i18n/terminalRoutes.ts";
import { defineConfig } from "astro/config";

import { buildOfflineCache } from "./offline.js";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import robotsTxt from "astro-robots-txt";

export default defineConfig({
	site: "https://gerasimov.dev",
	trailingSlash: "never",
	scopedStyleStrategy: "class",
	compressHTML: true,

	vite: {
		plugins: [tailwindcss()],
	},
	integrations: [
		sitemap({ filter: (url) => !new URL(url).pathname.endsWith("/404") }),
		{
			name: "cloudflare-pages",
			hooks: {
				"astro:build:done": ({ dir }) => {
					// Pages looks for the nearest 404.html, not 404/index.html.
					for (let locale of alternatives(defaultLocale)) {
						renameSync(
							new URL(locale + "/404/index.html", dir),
							new URL(locale + "/404.html", dir),
						);
					}
					let routes = { version: 1, include: [...terminalRoutes.keys()], exclude: [] };
					writeFileSync(new URL("_routes.json", dir), JSON.stringify(routes));
				},
			},
		},
		robotsTxt(),
		{ name: "offline", hooks: { "astro:build:done": buildOfflineCache } },
	],

	build: {
		assets: "assets",
	},

	i18n: {
		locales: languages,
		defaultLocale,
	},

	server: {
		host: true,
	},

	devToolbar: {
		enabled: false,
	},
});
