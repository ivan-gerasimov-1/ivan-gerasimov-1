import type { APIContext } from "astro";
import { content } from "#app/i18n/cv/en/cv.ts";

const { name, occupation, location, skills, employmentHistory, contacts, links } = content;
const resources = {
	me: { name, role: occupation, location, skills, experience: employmentHistory, contacts, links },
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
