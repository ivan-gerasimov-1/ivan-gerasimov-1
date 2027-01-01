import { profileContacts } from "./contacts.ts";
import type { TProfile } from "./types.ts";
import type { TPageMeta } from "#app/i18n/types.ts";

export const meta: TPageMeta = {
	description:
		"Ivan Gerasimov, Product Engineer. Ich entwickle mit TypeScript, React und Node.js Webanwendungen, die auch offline funktionieren. Erfahrung, Projekte und Kontakt.",
	title: "Ivan Gerasimov | Product Engineer",
};

export const content: TProfile = {
	name: "Ivan Gerasimov",
	role: "Product Engineer",
	description:
		"Ich entwickle Webanwendungen, die sich wie echte Software anfühlen. Dafür setze ich auf Domänenmodelle, Offline-Funktionalität und eine Architektur, die auch den ersten Kurswechsel übersteht. Seit <strong>10 Jahren</strong> arbeite ich in Start-ups an Fintech- und IoT-Produkten sowie an Software für gemeinnützige Organisationen und Großunternehmen. Meine Werkzeuge: <strong>TypeScript</strong>, <strong>React</strong> und <strong>Node.js</strong>. Ich übernehme genauso gern die technische Leitung eines Teams wie die eigenständige Entwicklung eines Produkts bis zur Veröffentlichung.",
	...profileContacts({
		linkedin: "LinkedIn-Profil",
		github: "GitHub-Profil",
		telegram: "Telegram",
	}),
	cv: {
		link: "/ivan-gerasimov_product-engineer_cv.pdf",
		label: "Lebenslauf herunterladen (PDF, Englisch)",
	},
	location: "Belgrad, Serbien",
	skills: [
		"JavaScript",
		"TypeScript",
		"React",
		"TanStack Query",
		"TanStack Router",
		"Zustand",
		"Redux",
		"Vue",
		"Vuex",
		"Node.js",
		"Express",
		"Fastify",
		"Hono",
		"Vite",
		"Webpack",
		"Vitest",
		"Jest",
		"Mocha",
		"Chai",
		"Sinon",
		"Docker",
		"git",
		"GitHub",
		"GitHub Actions",
		"GitLab",
		"GitLab CI",
		"Cloudflare",
		"Linux",
		"Hetzner",
		"MongoDB",
		"Clean Architecture",
		"Domain Driven Design",
		"Local-First",
		"Frontend",
		"Fullstack",
		"CI/CD",
		"AI Agents",
		"Claude",
		"Claude Code",
		"Codex",
	],
};
