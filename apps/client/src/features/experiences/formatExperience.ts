import type { TLocale } from "#app/i18n/types.ts";
import { experiences } from "./experiences.ts";

export function formattedExperiences(locale: TLocale) {
	let present = locale === "ru" ? "По настоящее время" : "Present";
	let month = new Intl.DateTimeFormat(locale, { month: "long", timeZone: "UTC" });
	function date([year, monthNumber]: readonly [number, number]) {
		let label = month.format(Date.UTC(year, monthNumber - 1));
		return label.charAt(0).toUpperCase() + label.slice(1) + " " + year;
	}
	return experiences(locale).map((job) => {
		let {
			id,
			name,
			start,
			end,
			country,
			position,
			summary,
			description,
			additional,
			achievements,
			skills,
		} = job;
		return {
			id,
			startYear: start[0],
			company: name + ", " + country,
			years: date(start) + " — " + (end ? date(end) : present),
			position,
			summary,
			description,
			additional,
			achievements,
			skills,
		};
	});
}
