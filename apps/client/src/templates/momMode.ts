import { unlock } from "#app/features/status/achievements.ts";
import { readPreference, savePreference } from "#app/utils/preferences.ts";

export function initializeMomMode(storage: Storage | undefined) {
	function setEnabled(isEnabled: boolean) {
		document.body.classList.toggle("mom", isEnabled);
		if (isEnabled) {
			unlock("mom");
		}
		savePreference(storage, "mom", String(isEnabled));
	}

	try {
		if (readPreference(storage, "mom") === "true") {
			setEnabled(true);
		}
	} catch {}

	return {
		toggle: () => setEnabled(!document.body.classList.contains("mom")),
		reset: () => setEnabled(false),
	};
}
