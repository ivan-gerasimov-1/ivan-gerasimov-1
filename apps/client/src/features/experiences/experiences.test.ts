import assert from "node:assert/strict";
import { test } from "node:test";
import { experiences } from "./experiences.ts";
import { formattedExperiences } from "./formatExperience.ts";

test("both locales describe the same jobs in reverse chronological order", () => {
	let jobs = experiences("en");
	let ids = jobs.map((job) => job.id);
	assert.equal(new Set(ids).size, ids.length);
	assert.deepEqual(
		experiences("ru").map((job) => [job.id, job.start[0]]),
		jobs.map((job) => [job.id, job.start[0]]),
	);
	let years = jobs.map((job) => job.start[0]);
	assert.deepEqual(
		years,
		years.toSorted((a, b) => b - a),
	);
});
test("timeline highlights keep the first three achievements without truncating the full history", () => {
	for (let job of formattedExperiences("en")) {
		let original = experiences("en").find(({ id }) => id === job.id);
		assert.deepEqual(job.achievements, original?.achievements);
		assert.deepEqual(job.highlights, original?.achievements?.slice(0, 3) ?? []);
	}
});

test("timeline and resume format the same dates for ongoing and past jobs", () => {
	let current = formattedExperiences("ru").find((job) => job.id === "fundraiseUp");
	assert.equal(current?.years, "Январь 2021 — По настоящее время");
	assert.equal(current?.shortYears, "2021—н. в.");
	let past = formattedExperiences("en").find((job) => job.id === "connio");
	assert.equal(past?.years, "June 2018 — January 2021");
	assert.equal(past?.shortYears, "2018—2021");
});
