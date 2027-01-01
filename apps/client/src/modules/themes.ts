export const THEMES = ["Midnight", "Graphite", "Aurora", "Ember", "Paper", "Terminal", "Prism"];

let prismUnlocked = false;
let previous: string | undefined;

export function availableThemes() {
	return THEMES.filter((name) => name !== "Prism" || prismUnlocked);
}

export function unlockPrism() {
	prismUnlocked = true;
}

export function currentTheme() {
	return document.body.dataset.theme || "Midnight";
}

export function selectTheme(name: string) {
	if (!availableThemes().includes(name)) return;
	let current = currentTheme();
	if (name !== current) previous = current;
	applyTheme(name);
	window.dispatchEvent(new Event("theme-selected"));
}

export function undoTheme() {
	if (previous && availableThemes().includes(previous)) applyTheme(previous);
	previous = undefined;
}

export function canUndoTheme() {
	return previous !== undefined;
}

function applyTheme(name: string) {
	document.body.dataset.theme = name;
	try {
		localStorage.setItem("appearance", name);
	} catch {}
}
