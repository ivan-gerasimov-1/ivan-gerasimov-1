import type { TLocale } from "#app/i18n/types.ts";
import { descriptions as en } from "./en.ts";
import { descriptions as ru } from "./ru.ts";
import { ECompany, type TJob } from "./types.ts";

const HIGHLIGHTS_PER_JOB = 3;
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

export function jobSummary(job: TJob) {
	return {
		id: job.id,
		startYear: job.start[0],
		position: job.position,
		summary: job.summary,
		skills: job.skills,
	};
}

export function experienceFacts(jobs: TJob[]) {
	return jobs.flatMap(jobHighlights);
}

export function jobHighlights(job: TJob) {
	return job.achievements?.slice(0, HIGHLIGHTS_PER_JOB) ?? [];
}

export function experiences(locale: TLocale) {
	return JOBS.map<TJob>((job) => ({ ...job, ...DESCRIPTIONS[locale][job.id] }));
}
