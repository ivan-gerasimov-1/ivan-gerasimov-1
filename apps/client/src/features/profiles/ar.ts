import { profileContacts } from "./contacts.ts";
import type { TProfile } from "./types.ts";
import type { TPageMeta } from "#app/i18n/types.ts";

export const meta: TPageMeta = {
	description:
		"إيفان غيراسيموف، مهندس منتجات برمجية يطوّر تطبيقات ويب تعمل دون اتصال بالإنترنت باستخدام TypeScript وReact وNode.js. خبراتي ومشاريعي وطرق التواصل معي.",
	title: "إيفان غيراسيموف | مهندس منتجات برمجية",
};
export const content: TProfile = {
	name: "إيفان غيراسيموف",
	role: "مهندس منتجات برمجية",
	description: `
أطوّر تطبيقات ويب تضاهي البرامج المثبّتة على جهازك. أبنيها على نماذج تعكس طبيعة العمل، وأتيح استخدامها دون اتصال بالإنترنت، وأصمّم بنيتها لتصمد حين يتغيّر مسار المنتج.
لديّ خبرة <strong>عشر سنوات</strong> في شركات ناشئة تعمل في مجالات التقنية المالية وإنترنت الأشياء وخدمات المنظمات غير الربحية وحلول المؤسسات.
أستخدم <strong>TypeScript</strong> و<strong>React</strong> و<strong>Node.js</strong>.
أجيد قيادة الفريق تقنيًا بقدر ما أجيد تطوير منتج وإطلاقه بمفردي.
`,
	...profileContacts({
		email: "البريد الإلكتروني",
		linkedin: "ملفي على LinkedIn",
		github: "ملفي على GitHub",
		telegram: "تيليغرام",
	}),
	cv: {
		link: "/ivan-gerasimov_product-engineer_cv.pdf",
		label: "تنزيل السيرة الذاتية (بالإنجليزية)",
	},
	location: "بلغراد، صربيا",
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
