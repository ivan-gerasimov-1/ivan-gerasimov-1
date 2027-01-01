import { readPreference, savePreference } from "#app/utils/preferences.ts";
import { createDiscoveries } from "./discoveries.ts";
import { SECRETS } from "./types.ts";

export function loadDiscoveries(storage: Pick<Storage, "getItem" | "setItem"> | undefined) {
	let saved = SECRETS.filter((key) => readPreference(storage, "egg:" + key));
	return createDiscoveries(saved, (key) => savePreference(storage, "egg:" + key, "1"));
}
