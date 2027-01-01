import { profileContacts } from "./contacts.ts";
import type { TProfile } from "./types.ts";
import type { TPageMeta } from "#app/i18n/types.ts";

export const meta: TPageMeta = {
	description:
		"Ivan Gerasimov, product engineer building offline-capable web applications with TypeScript, React and Node.js. Experience, projects and contact details.",
	title: "Ivan Gerasimov | Product Engineer",
};

export const content: TProfile = {
	name: "Ivan Gerasimov",
	role: "Product Engineer",
	description: `
		I build web applications that work like real software with domain models,
		offline capability and architecture that survives past the first pivot.
		<strong>10 years</strong> across startups in fintech, IoT, nonprofit and
		enterprise. <strong>TypeScript</strong>, <strong>React</strong>,
		<strong>Node.js</strong>. Equally comfortable leading a team technically
		or shipping alone.
	`,
	...profileContacts({
		linkedin: "LinkedIn profile",
		github: "GitHub profile",
		telegram: "Telegram",
	}),
	cv: {
		link: "/ivan-gerasimov_product-engineer_cv.pdf",
		label: "Download CV",
	},
	location: "Belgrade, Serbia",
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
