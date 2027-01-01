import type { TLocale } from "#app/i18n/types.ts";
import { descriptions as en } from "./en.ts";
import { descriptions as ru } from "./ru.ts";
import { ECompany } from "./types.ts";

const DESCRIPTIONS = { en, ru };
const JOBS = [
	{ id: ECompany.fundraiseUp, name: "Fundraise Up", start: [2021, 1], end: null },
	{ id: ECompany.connio, name: "Connio", start: [2018, 6], end: [2021, 1] },
	{ id: ECompany.arm, name: "ARM", start: [2017, 5], end: [2018, 6] },
	{ id: ECompany.efResearch, name: "E&F Research", start: [2016, 4], end: [2017, 5] },
	{
		id: ECompany.postcardAndTag,
		name: "Postcard & Tag",
		shortName: "Postcard&Tag",
		start: [2015, 8],
		end: [2016, 1],
	},
] as const;

export function experiences(locale: TLocale) {
	let present = locale === "ru" ? "По настоящее время" : "Present";
	let shortPresent = locale === "ru" ? "н. в." : "Present";
	let month = new Intl.DateTimeFormat(locale, { month: "long", timeZone: "UTC" });
	function date([year, monthNumber]: readonly [number, number]) {
		let label = month.format(Date.UTC(year, monthNumber - 1));
		return label.charAt(0).toUpperCase() + label.slice(1) + " " + year;
	}
	return JOBS.map((job) => {
		let { id, name, start, end } = job;
		let { country, ...details } = DESCRIPTIONS[locale][id];
		return {
			id,
			name: "shortName" in job ? job.shortName : name,
			startYear: start[0],
			shortYears: start[0] + "—" + (end?.[0] ?? shortPresent),
			company: name + ", " + country,
			years: date(start) + " — " + (end ? date(end) : present),
			...details,
		};
	});
}
