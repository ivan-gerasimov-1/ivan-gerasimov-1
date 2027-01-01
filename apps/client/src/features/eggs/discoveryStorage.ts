import { createDiscoveries } from "./discoveries.ts";
import { SECRETS } from "./types.ts";

export function loadDiscoveries(storage: Pick<Storage, "getItem" | "setItem"> | undefined) {
	let saved = SECRETS.filter((key) => {
		try {
			return storage?.getItem("egg:" + key);
		} catch {
			return false;
		}
	});
	return createDiscoveries(saved, (key) => {
		try {
			storage?.setItem("egg:" + key, "1");
		} catch {}
	});
}
