import type { TLocale } from "#app/i18n/types.ts";
import { experiences } from "./experiences.ts";

export function formattedExperiences(locale: TLocale) {
	let present = locale === "ru" ? "По настоящее время" : "Present";
	let monthFormatter = new Intl.DateTimeFormat(locale, { month: "long", timeZone: "UTC" });

	function formatMonthYear([year, monthNumber]: readonly [number, number]) {
		let label = monthFormatter.format(Date.UTC(year, monthNumber - 1));
		return label.charAt(0).toUpperCase() + label.slice(1) + " " + year;
	}

	return experiences(locale).map((job) => {
		let { start, end } = job;
		let endLabel = end ? formatMonthYear(end) : present;

		return {
			id: job.id,
			startYear: start[0],
			company: job.name + ", " + job.country,
			years: formatMonthYear(start) + " — " + endLabel,
			position: job.position,
			summary: job.summary,
			description: job.description,
			additional: job.additional,
			achievements: job.achievements,
			skills: job.skills,
		};
	});
}
