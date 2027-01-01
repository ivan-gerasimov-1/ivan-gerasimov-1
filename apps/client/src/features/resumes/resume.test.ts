import assert from "node:assert/strict";
import { test } from "node:test";
import { formattedExperiences } from "../experiences/formatExperience.ts";
import { content as profile } from "../profiles/ru.ts";
import { content as details } from "./ru.ts";
import { createResume } from "./resume.ts";

test("resume combines profile, employment history and local CV details", () => {
	let jobs = formattedExperiences("ru");
	let resume = createResume(profile, jobs, details);
	assert.equal(resume.occupation, profile.role);
	assert.equal(resume.about, profile.description);
	assert.deepEqual(resume.contacts, profile.contacts);
	assert.deepEqual(resume.employmentHistory, jobs);
	assert.deepEqual(resume.education, details.education);
	assert.deepEqual(resume.languages, details.languages);
});
