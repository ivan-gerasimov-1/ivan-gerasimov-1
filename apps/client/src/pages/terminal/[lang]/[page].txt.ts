import type { APIContext } from "astro";
import { content as en } from "#app/features/profiles/en.ts";
import { content as ru } from "#app/features/profiles/ru.ts";
import { formattedExperiences } from "#app/features/experiences/formatExperience.ts";
import { build } from "#app/features/status/build.ts";

export function getStaticPaths() {
	return (["en", "ru"] as const).flatMap((lang) => {
		let profile = lang === "ru" ? ru : en;
		let base = "gerasimov.dev" + (lang === "ru" ? "/ru" : "");
		let header = [profile.name, profile.role, profile.location, profile.email.to].join("\n");
		let jobs = formattedExperiences(lang).map((job) =>
			[job.company, job.years, job.position, job.description].join("\n"),
		);
		let help = ["cv", "status", "coffee"].map((path) => "curl " + base + "/" + path).join("\n");
		let pages = {
			home: [header, profile.skills.slice(0, 6).join(" · "), help].join("\n\n"),
			cv: [header, ...jobs, "https://gerasimov.dev" + profile.cv.link].join("\n\n"),
			status: Object.entries(build)
				.map(([key, value]) => key.padEnd(14) + value)
				.join("\n"),
			help,
			coffee:
				"418 I'm a teapot\n\n" +
				(lang === "ru" ? "Код для коллекции на " : "Unlock code for ") +
				base +
				"/status#achievements: EARL-GREY",
		};
		return Object.entries(pages).map(([page, body]) => ({
			params: { lang, page },
			props: { body },
		}));
	});
}

export function GET({ props }: APIContext) {
	return new Response(props.body + "\n");
}
