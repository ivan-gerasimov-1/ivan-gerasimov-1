import { queryElement } from "#app/utils/queryElement.ts";
import type { TEggAction, TSecret } from "./types.ts";
import { type createDiscoveries, pick } from "./discoveries.ts";

export function initializeEggs(
	discoveries: ReturnType<typeof createDiscoveries>,
	onComplete: () => void,
) {
	let restore = queryElement("#restore-view", HTMLButtonElement);
	let discovery = queryElement("#discovery", HTMLDialogElement);
	let message = queryElement("p", HTMLParagraphElement, discovery);
	let facts = Array.from(
		discovery.querySelectorAll<HTMLElement>("[data-fact]"),
		(item) => item.dataset.fact,
	);
	let disabledSheets: StyleSheet[] = [];

	restore.onclick = reset;
	window.addEventListener("keydown", (event) => {
		if (event.key === "Escape" && !document.querySelector("dialog[open]")) {
			reset();
		}
	});

	return { run, reset };

	function run(action: TEggAction) {
		reset();
		let secret = action === "surprise" ? discoveries.surprise() : action;
		let result = discoveries.discover(secret);
		if (!result) {
			return;
		}

		let { key, unlocked, progress } = result;
		let text = revealSecret(key);
		if (unlocked) {
			onComplete();
			text += discovery.dataset.unlocked ?? "";
		}
		if (!text) {
			return;
		}

		message.textContent = `${text} · ${progress}`;
		discovery.showModal();
	}

	function revealSecret(key: TSecret) {
		if (key === "fact") {
			return pick(facts)?.trim() ?? "";
		}

		restore.hidden = false;
		if (key === "matrix") {
			document.body.classList.add("matrix");
		}
		if (key === "css") {
			disableStyles();
		}

		return "";
	}

	function disableStyles() {
		disabledSheets = [...document.styleSheets].filter((sheet) => !sheet.disabled);
		for (let sheet of disabledSheets) {
			sheet.disabled = true;
		}
		restore.focus();
	}

	function reset() {
		for (let sheet of disabledSheets) {
			sheet.disabled = false;
		}
		disabledSheets = [];
		document.body.classList.remove("matrix");
		restore.hidden = true;
	}
}
