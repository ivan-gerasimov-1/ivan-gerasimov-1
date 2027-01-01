import { labelsByLocale } from "./content.ts";
import type { TLocale } from "#app/i18n/types.ts";
import { experiences, jobSummary } from "./experiences.ts";

export function formattedExperiences(locale: TLocale) {
	let present = labelsByLocale[locale].present;
	let monthFormatter = new Intl.DateTimeFormat(locale, { month: "long", timeZone: "UTC" });

	function formatMonthYear([year, monthNumber]: readonly [number, number]) {
		let label = monthFormatter.format(Date.UTC(year, monthNumber - 1));
		return label.charAt(0).toUpperCase() + label.slice(1) + " " + year;
	}

	return experiences(locale).map((job) => {
		let { start, end } = job;
		let endLabel = end ? formatMonthYear(end) : present;

		return {
			...jobSummary(job),
			company: job.name + (locale === "ar" ? "، " : ", ") + job.country,
			years: formatMonthYear(start) + " — " + endLabel,
			description: job.description,
			additional: job.additional,
			achievements: job.achievements,
		};
	});
}
