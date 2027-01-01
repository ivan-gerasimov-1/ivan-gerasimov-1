// Badge catalog
export const badges = {
	status: "Health Check",
	cv: "Paperwork",
	changelog: "Release Notes",
	mom: "Now I Understand",
	inspect: "Under the Hood",
	theme: "Make It Yours",
	offline: "No Internet, No Problem",
	eggs: "Easter Bunny",
	terminal: "Terminally Online",
} as const;

export type Badge = keyof typeof badges;
export const ids = Object.keys(badges) as Badge[];

// Local progress
const PROGRESS_KEY = "ivan:achievements";

function isUnlockTimestamp(value: unknown): value is number {
	return (
		typeof value === "number" && Number.isSafeInteger(value) && value > 0 && value <= Date.now()
	);
}

export function readProgress(): Partial<Record<Badge, number>> {
	try {
		let data = JSON.parse(localStorage.getItem(PROGRESS_KEY) || "{}");
		let unlockedIds = ids.filter((id) => isUnlockTimestamp(data[id]));

		return Object.fromEntries(unlockedIds.map((id) => [id, data[id]]));
	} catch {
		return {};
	}
}

export function unlock(id: Badge) {
	let progress = readProgress();
	if (progress[id]) {
		return;
	}

	progress[id] = Date.now();
	try {
		localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
	} catch {
		return;
	}

	window.dispatchEvent(new CustomEvent("achievement", { detail: id }));
}
