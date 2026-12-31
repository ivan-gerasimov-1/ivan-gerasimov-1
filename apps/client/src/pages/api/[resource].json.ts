import type { APIRoute } from "astro";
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

export const GET: APIRoute = ({ props }) => Response.json(props.data);
