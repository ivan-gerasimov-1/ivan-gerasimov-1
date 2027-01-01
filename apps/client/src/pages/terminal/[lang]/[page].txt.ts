import { languages, type TLocale } from "#app/i18n/locales.ts";
import type { TerminalPage } from "#app/i18n/terminalRoutes.ts";
import { createI18nLink } from "#app/i18n/i18nLink.ts";
import { statusContent } from "#app/features/status/content.ts";
import type { APIContext } from "astro";
import { profiles } from "#app/features/profiles/profiles.ts";
import { formattedExperiences } from "#app/features/experiences/formatExperience.ts";
import { build } from "#app/features/status/build.ts";

const HOME_SKILL_LIMIT = 6;
const STATUS_LABEL_WIDTH = 14;

// Text formatting
function formatBuildStatus(lang: TLocale) {
	return Object.entries(build)
		.map(
			([key, value]) =>
				(lang === "ar" ? statusContent.ar.fields[key as keyof typeof build] : key).padEnd(
					STATUS_LABEL_WIDTH,
				) + value,
		)
		.join("\n");
}

function formatCoffeeMessage(base: string, lang: TLocale) {
	let prompt = statusContent[lang].coffee;
	return `418 I'm a teapot\n\n${prompt}${base}/status#achievements: EARL-GREY`;
}

// Terminal pages
function terminalPages(lang: TLocale): Record<TerminalPage, string> {
	let profile = profiles[lang].content;
	let base = "gerasimov.dev" + createI18nLink("/", lang).replace(/\/$/, "");
	let header = [profile.name, profile.role, profile.location, profile.email.to].join("\n");
	let jobs = formattedExperiences(lang).map((job) =>
		[job.company, job.years, job.position, job.description].join("\n"),
	);
	let help = ["cv", "status", "coffee"].map((path) => "curl " + base + "/" + path).join("\n");

	return {
		home: [header, profile.skills.slice(0, HOME_SKILL_LIMIT).join(" · "), help].join("\n\n"),
		cv: [
			header,
			...jobs,
			(lang === "ar" ? profile.cv.label + "\n" : "") + "https://gerasimov.dev" + profile.cv.link,
		].join("\n\n"),
		status: formatBuildStatus(lang),
		help,
		coffee: formatCoffeeMessage(base, lang),
	};
}

// Astro routes
export function getStaticPaths() {
	return languages.flatMap((lang) => {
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
