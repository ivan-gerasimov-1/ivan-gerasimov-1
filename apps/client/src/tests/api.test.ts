import assert from "node:assert/strict";
import { test } from "node:test";
import { getStaticPaths } from "../pages/api/[resource].json.ts";

test("public profile only exposes API fields and shares the standalone experience response", () => {
	let routes = getStaticPaths();
	let profile = routes.find(({ params }) => params.resource === "me")?.props.data;
	assert.ok(profile && "experience" in profile);
	assert.deepEqual(Object.keys(profile).sort(), [
		"contacts",
		"experience",
		"links",
		"location",
		"name",
		"role",
		"skills",
	]);
	let jobs = routes.find(({ params }) => params.resource === "experience")?.props.data;
	assert.deepEqual(profile.experience, jobs);
	assert.ok(profile.experience.length);
	let fields = new Set([
		"company",
		"position",
		"years",
		"additional",
		"description",
		"summary",
		"achievements",
		"skills",
	]);
	for (let job of profile.experience) {
		assert.ok(job.company && job.position && job.years);
		for (let key of Object.keys(job)) {
			assert.ok(fields.has(key), key);
		}
	}
});
