import type { APIContext } from "astro";
import { content as en } from "#app/features/profiles/en.ts";
import { content as ru } from "#app/features/profiles/ru.ts";
import { formattedExperiences } from "#app/features/experiences/formatExperience.ts";
import { build } from "#app/features/status/build.ts";

const HOME_SKILL_LIMIT = 6;
const STATUS_LABEL_WIDTH = 14;

// Text formatting
function formatBuildStatus() {
	return Object.entries(build)
		.map(([key, value]) => key.padEnd(STATUS_LABEL_WIDTH) + value)
		.join("\n");
}

function formatCoffeeMessage(base: string, isRussian: boolean) {
	let prompt = isRussian ? "Код для коллекции на " : "Unlock code for ";
	return `418 I'm a teapot\n\n${prompt}${base}/status#achievements: EARL-GREY`;
}

// Terminal pages
function terminalPages(lang: "en" | "ru") {
	let isRussian = lang === "ru";
	let profile = isRussian ? ru : en;
	let base = "gerasimov.dev" + (isRussian ? "/ru" : "");
	let header = [profile.name, profile.role, profile.location, profile.email.to].join("\n");
	let jobs = formattedExperiences(lang).map((job) =>
		[job.company, job.years, job.position, job.description].join("\n"),
	);
	let help = ["cv", "status", "coffee"].map((path) => "curl " + base + "/" + path).join("\n");

	return {
		home: [header, profile.skills.slice(0, HOME_SKILL_LIMIT).join(" · "), help].join("\n\n"),
		cv: [header, ...jobs, "https://gerasimov.dev" + profile.cv.link].join("\n\n"),
		status: formatBuildStatus(),
		help,
		coffee: formatCoffeeMessage(base, isRussian),
	};
}

// Astro routes
export function getStaticPaths() {
	return (["en", "ru"] as const).flatMap((lang) => {
		let pages = terminalPages(lang);
		return Object.entries(pages).map(([page, body]) => ({
			params: { lang, page },
			props: { body },
		}));
	});
}

export function GET({ props }: APIContext) {
	return new Response(props.body + "\n");
}
