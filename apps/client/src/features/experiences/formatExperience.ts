import type { TLocale } from "#app/i18n/types.ts";
import { experiences } from "./experiences.ts";

export function formattedExperiences(locale: TLocale) {
	let present = locale === "ru" ? "По настоящее время" : "Present";
	let shortPresent = locale === "ru" ? "н. в." : "Present";
	let month = new Intl.DateTimeFormat(locale, { month: "long", timeZone: "UTC" });
	function date([year, monthNumber]: readonly [number, number]) {
		let label = month.format(Date.UTC(year, monthNumber - 1));
		return label.charAt(0).toUpperCase() + label.slice(1) + " " + year;
	}
	return experiences(locale).map((job) => {
		let { id, name, start, end, country, shortName, ...details } = job;
		return {
			id,
			name: shortName ?? name,
			highlights: details.achievements?.slice(0, 3) ?? [],
			startYear: start[0],
			shortYears: start[0] + "—" + (end?.[0] ?? shortPresent),
			company: name + ", " + country,
			years: date(start) + " — " + (end ? date(end) : present),
			...details,
		};
	});
}
