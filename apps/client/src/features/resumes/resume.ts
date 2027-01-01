import type { TCVContent, TResumeDetails, TResumeProfile } from "./types.ts";

export function createResume(
	profile: TResumeProfile,
	employmentHistory: TCVContent["employmentHistory"],
	details: TResumeDetails,
): TCVContent {
	let { name, role, description, location, contacts, links, skills } = profile;
	return {
		name,
		occupation: role,
		about: description,
		location,
		contacts,
		links,
		skills,
		employmentHistory,
		...details,
	};
}
