import assert from "node:assert/strict";
import { test } from "node:test";
import { formattedExperiences } from "../experiences/formatExperience.ts";
import { languages } from "../../i18n/locales.ts";
import { profiles } from "../profiles/profiles.ts";
import { resumes } from "./resumes.ts";
import { createResume } from "./resume.ts";

for (let locale of languages)
	test(locale + ": resume combines profile, employment history and local CV details", () => {
		let jobs = formattedExperiences(locale);
		let profile = profiles[locale].content;
		let details = resumes[locale].content;
		let resume = createResume(profile, jobs, details);
		assert.equal(resume.occupation, profile.role);
		assert.equal(resume.about, profile.description);
		assert.deepEqual(resume.contacts, profile.contacts);
		assert.deepEqual(resume.employmentHistory, jobs);
		assert.deepEqual(resume.education, details.education);
		assert.deepEqual(resume.languages, details.languages);
	});
