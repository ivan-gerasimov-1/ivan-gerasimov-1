import type { APIContext } from "astro";
import { content } from "#app/features/profiles/en.ts";
import { experiences } from "#app/features/experiences/experiences.ts";

let { name, role, location, skills } = content;
let contacts = content.contacts.map(({ label, contact, url }) => ({ label, contact, url }));
let links = content.links.map(({ url, title }) => ({ url, title }));
let employmentHistory = experiences("en").map(
	({ company, position, years, additional, description, summary, achievements, skills }) => ({
		company,
		position,
		years,
		additional,
		description,
		summary,
		achievements,
		skills,
	}),
);
let resources = {
	me: { name, role, location, skills, experience: employmentHistory, contacts, links },
	experience: employmentHistory,
	skills,
	contacts: { contacts, links },
};

export function getStaticPaths() {
	return Object.entries(resources).map(([resource, data]) => ({
		params: { resource },
		props: { data },
	}));
}

export function GET({ props }: APIContext) {
	return Response.json(props.data);
}
