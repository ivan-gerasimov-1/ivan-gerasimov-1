import type { TProfile } from "../profiles/types.ts";
import type { TCVContent, TResumeDetails } from "./types.ts";

export function createResume(
	profile: TProfile,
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
