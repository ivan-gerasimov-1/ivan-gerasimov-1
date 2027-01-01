import type { TLocale } from "#app/i18n/types.ts";
import { jobHighlights } from "./experiences.ts";
import type { TJob } from "./types.ts";

export function timelineCompanies(jobs: TJob[], locale: TLocale) {
	let present = locale === "ru" ? "н. в." : "Present";
	return jobs.map((job) => ({
		id: job.id,
		name: job.shortName ?? job.name,
		position: job.position,
		summary: job.summary,
		skills: job.skills,
		startYear: job.start[0],
		shortYears: job.start[0] + "—" + (job.end?.[0] ?? present),
		highlights: jobHighlights(job),
	}));
}
