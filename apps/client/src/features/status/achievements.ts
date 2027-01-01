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
let key = "ivan:achievements";

export function readProgress(): Partial<Record<Badge, number>> {
	try {
		let data = JSON.parse(localStorage.getItem(key) || "{}");
		return Object.fromEntries(
			ids
				.filter((id) => Number.isSafeInteger(data[id]) && data[id] > 0 && data[id] <= Date.now())
				.map((id) => [id, data[id]]),
		);
	} catch {
		return {};
	}
}

export function unlock(id: Badge) {
	let progress = readProgress();
	if (progress[id]) return;
	progress[id] = Date.now();
	try {
		localStorage.setItem(key, JSON.stringify(progress));
	} catch {
		return;
	}
	window.dispatchEvent(new CustomEvent("achievement", { detail: id }));
}
