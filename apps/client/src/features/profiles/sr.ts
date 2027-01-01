import { profileContacts } from "./contacts.ts";
import type { TProfile } from "./types.ts";
import type { TPageMeta } from "#app/i18n/types.ts";

export const meta: TPageMeta = {
	description:
		"Иван Герасимов, инжењер за развој софтверских производа. Развијам веб апликације које раде и без интернета. Искуство, пројекти и контакти.",
	title: "Иван Герасимов — Инжењер за развој софтверских производа",
};

export const content: TProfile = {
	name: "Иван Герасимов",
	role: "Product Engineer",
	description:
		"Развијам веб апликације које раде и без интернета. Користим доменске моделе и пројектујем архитектуру која може да издржи и прву већу промену правца производа. Имам <strong>10 година искуства</strong> у развоју софтвера за финансије, повезане уређаје, непрофитне организације и велике компаније. Користим <strong>TypeScript</strong>, <strong>React</strong> и <strong>Node.js</strong>. Подједнако ми лежи да технички водим тим и да самостално развијам производ.",
	...profileContacts({
		linkedin: "LinkedIn профил",
		github: "GitHub профил",
		telegram: "Telegram",
	}),
	cv: {
		link: "/ivan-gerasimov_product-engineer_cv.pdf",
		label: "Преузми биографију на енглеском",
	},
	location: "Београд, Србија",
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
