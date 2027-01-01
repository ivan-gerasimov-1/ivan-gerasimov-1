import { profileContacts } from "./contacts.ts";
import type { TProfile } from "./types.ts";
import type { TPageMeta } from "#app/i18n/types.ts";

export const meta: TPageMeta = {
	description:
		"Ivan Gerasimov, ingeniero de producto especializado en aplicaciones web que funcionan sin conexión con TypeScript, React y Node.js. Experiencia, proyectos y contacto.",
	title: "Ivan Gerasimov | Ingeniero de producto",
};

export const content: TProfile = {
	name: "Ivan Gerasimov",
	role: "Ingeniero de producto",
	description: `Desarrollo aplicaciones web que funcionan como programas de escritorio, con modelos de dominio, soporte sin conexión y una arquitectura que resiste el primer cambio de rumbo. Llevo <strong>10 años</strong> trabajando en startups de tecnología financiera e IoT, en el sector sin ánimo de lucro y en software empresarial. <strong>TypeScript</strong>, <strong>React</strong>, <strong>Node.js</strong>. Me siento igual de cómodo al frente de un equipo técnico que sacando adelante un producto por mi cuenta.`,
	...profileContacts({
		linkedin: "Perfil de LinkedIn",
		github: "Perfil de GitHub",
		telegram: "Telegram",
	}),
	cv: {
		link: "/ivan-gerasimov_product-engineer_cv.pdf",
		label: "Descargar CV (en inglés)",
	},
	location: "Belgrado, Serbia",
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
