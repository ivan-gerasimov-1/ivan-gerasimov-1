import { profileContacts } from "./contacts.ts";
import type { TProfile } from "./types.ts";
import type { TPageMeta } from "#app/i18n/types.ts";

export const meta: TPageMeta = {
	description:
		"Ivan Gerasimov, ingénieur produit. Je développe des applications web utilisables hors ligne avec TypeScript, React et Node.js. Parcours, projets et coordonnées.",
	title: "Ivan Gerasimov | Ingénieur produit",
};

export const content: TProfile = {
	name: "Ivan Gerasimov",
	role: "Ingénieur produit",
	description: `Je conçois des applications web qui ont tout d’un vrai logiciel : un modèle métier,
		un fonctionnement hors ligne et une architecture qui résiste au premier changement de cap.
		J’ai <strong>10 ans d’expérience</strong> dans des start-up de la fintech, de l’Internet des objets,
		du secteur associatif et des logiciels d’entreprise. Mes outils : <strong>TypeScript</strong>,
		<strong>React</strong> et <strong>Node.js</strong>. Je suis aussi à l’aise pour assurer la direction
		technique d’une équipe que pour mener seul un projet jusqu’à sa mise en production.`,
	...profileContacts({
		linkedin: "Profil LinkedIn",
		github: "Profil GitHub",
		telegram: "Telegram",
	}),
	cv: {
		link: "/ivan-gerasimov_product-engineer_cv.pdf",
		label: "Télécharger le CV (en anglais)",
	},
	location: "Belgrade, Serbie",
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
