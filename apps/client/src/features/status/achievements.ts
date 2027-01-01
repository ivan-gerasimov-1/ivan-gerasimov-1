// Badge catalog
export const badges = {
	status: ["Health Check", "Open status", "Открыть статус"],
	cv: ["Paperwork", "Visit the CV", "Открыть резюме"],
	changelog: ["Release Notes", "Read the changelog", "Заглянуть в историю изменений"],
	mom: ["Now I Understand", "Try Mom Mode", "Включить режим для мамы"],
	inspect: ["Under the Hood", "Enable developer mode", "Включить режим разработчика"],
	theme: ["Make It Yours", "Pick a theme", "Выбрать тему"],
	offline: ["No Internet, No Problem", "Visit offline", "Открыть сайт без сети"],
	eggs: ["Easter Bunny", "Find every surprise", "Найти все пасхалки"],
	terminal: ["Terminally Online", "Try curl gerasimov.dev", "Попробовать curl gerasimov.dev"],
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
