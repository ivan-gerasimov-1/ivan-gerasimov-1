import { unlock } from "../status/achievements.ts";
import { isShortcutBlocked } from "#app/utils/isShortcutBlocked.ts";
import { queryElement } from "#app/utils/queryElement.ts";

const VIEWPORT_MARGIN = 4;
const TARGET_GAP = 6;
const MAX_LABEL_LENGTH = 80;
const BYTES_PER_KIB = 1024;
const TARGETS = "[data-component], [data-inspectable], [data-inspect-actions] :is(a, button)";

export function initializeInspector() {
	let overlay = queryElement("#inspector", HTMLElement);
	let exit = queryElement("#exit-inspector", HTMLButtonElement);
	let box = queryElement("#bounds", HTMLElement, overlay);
	let info = queryElement("pre", HTMLPreElement, overlay);
	let target = queryElement("[data-inspect-start]", HTMLElement);
	let layer = queryElement("#layer", HTMLSelectElement);

	// Overlay layout
	function draw() {
		if (overlay.hidden) {
			return;
		}

		let rect = target.getBoundingClientRect();
		info.textContent = describe(rect);
		Object.assign(box.style, {
			left: `${rect.left}px`,
			top: `${rect.top}px`,
			width: `${rect.width}px`,
			height: `${rect.height}px`,
		});
		positionInfo(rect);
	}

	function positionInfo(rect: DOMRect) {
		info.style.left = "";
		let rightLimit = innerWidth - info.offsetWidth - VIEWPORT_MARGIN;
		let left = Math.max(VIEWPORT_MARGIN, Math.min(rect.left, rightLimit));
		info.style.left = `${left}px`;

		let top = rect.bottom + TARGET_GAP;
		if (top + info.offsetHeight + VIEWPORT_MARGIN >= innerHeight) {
			top = Math.max(VIEWPORT_MARGIN, rect.top - info.offsetHeight - TARGET_GAP);
		}
		info.style.top = `${top}px`;
	}

	// Layer content
	function describe(rect: DOMRect) {
		if (layer.value === "performance") {
			return performanceInfo();
		}
		if (layer.value === "accessibility") {
			return accessibilityInfo();
		}
		if (layer.value === "html") {
			let clone = target.cloneNode(false);
			return clone instanceof Element ? clone.outerHTML : "";
		}

		let name = target.dataset.component ?? target.localName;
		let size = `${Math.round(rect.width)} × ${Math.round(rect.height)}`;
		if (layer.value === "components") {
			return `<${name} />\n${size}`;
		}

		let style = getComputedStyle(target);
		return [
			`<${name} />  ${size}`,
			`padding: ${style.padding}`,
			`margin: ${style.margin}`,
			`${style.fontFamily.split(",")[0]} ${style.fontSize}`,
			style.color,
		].join("\n");
	}

	function pageTabOrder() {
		let elements = document.querySelectorAll<HTMLElement>("a[href],button,input,select,[tabindex]");
		return [...elements].filter(
			(element) =>
				element.tabIndex >= 0 &&
				element.getClientRects().length &&
				element !== layer &&
				element !== exit,
		);
	}

	function accessibilityInfo() {
		let tabOrder = pageTabOrder();
		let label =
			target.ariaLabel ||
			target.getAttribute("alt") ||
			target.innerText.trim().slice(0, MAX_LABEL_LENGTH);

		return [
			`element: ${target.localName}`,
			`role: ${target.role || "implicit"}`,
			`label: ${label}`,
			`Tab: ${tabOrder.indexOf(target) + 1 || "—"}`,
		].join("\n");
	}

	function performanceInfo() {
		let navigation = performance.getEntriesByType("navigation")[0];
		if (
			typeof PerformanceNavigationTiming === "undefined" ||
			!(navigation instanceof PerformanceNavigationTiming)
		) {
			return "Performance data unavailable";
		}

		let resources = performance.getEntriesByType("resource");
		let bytes = navigation.transferSize;
		for (let entry of resources) {
			if (entry instanceof PerformanceResourceTiming) {
				bytes += entry.transferSize;
			}
		}
		return [
			`DOM ready: ${Math.round(navigation.domContentLoadedEventEnd)} ms`,
			`${resources.length} resources`,
			`Transferred: ${Math.round(bytes / BYTES_PER_KIB)} KiB`,
		].join("\n");
	}

	// Visibility and input
	function toggle() {
		let shouldHide = !overlay.hidden;
		exit.hidden = shouldHide;
		overlay.hidden = shouldHide;
		layer.hidden = shouldHide;

		document.body.classList.toggle("inspecting", !overlay.hidden);
		if (!overlay.hidden) {
			unlock("inspect");
		}
		draw();
	}

	function close() {
		if (!overlay.hidden) {
			toggle();
		}
	}

	layer.onchange = draw;
	exit.onclick = toggle;

	window.addEventListener("keydown", (event) => {
		if (event.repeat || event.metaKey || event.ctrlKey || event.altKey || isShortcutBlocked()) {
			return;
		}
		if (
			event.code === "Backquote" ||
			event.key === "~" ||
			(event.key === "Escape" && !overlay.hidden)
		) {
			toggle();
		}
	});

	window.addEventListener("pointermove", (event) => {
		if (overlay.hidden || !(event.target instanceof Element)) {
			return;
		}

		let node = event.target.closest<HTMLElement>(TARGETS);
		if (node && node !== target) {
			target = node;
			draw();
		}
	});

	document.addEventListener("focusin", (event) => {
		if (overlay.hidden || !(event.target instanceof HTMLElement)) {
			return;
		}

		let focused = event.target;
		if (!focused.closest("[data-inspect-region]") || focused === layer || focused === exit) {
			return;
		}

		target = focused;
		draw();
	});

	window.addEventListener("resize", draw);
	window.addEventListener("scroll", draw);
	return { toggle, close };
}
