import { labelsByLocale } from "./content.ts";
import type { TLocale } from "#app/i18n/types.ts";
import { jobHighlights, jobSummary } from "./experiences.ts";
import type { TJob } from "./types.ts";

export function timelineCompanies(jobs: TJob[], locale: TLocale) {
	let present = labelsByLocale[locale].shortPresent;
	return jobs.map((job) => ({
		...jobSummary(job),
		name: job.shortName ?? job.name,
		shortYears: job.start[0] + "—" + (job.end?.[0] ?? present),
		highlights: jobHighlights(job),
	}));
}
