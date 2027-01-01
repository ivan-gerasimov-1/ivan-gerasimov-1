import { unlock } from "../status/achievements.ts";
import { queryElement } from "#app/utils/queryElement.ts";

const TARGETS = "[data-component], [data-inspectable], [data-inspect-actions] :is(a, button)";

export function initializeInspector() {
	let overlay = queryElement("#inspector", HTMLElement);
	let exit = queryElement("#exit-inspector", HTMLButtonElement);
	let box = queryElement("#bounds", HTMLElement, overlay);
	let info = queryElement("pre", HTMLPreElement, overlay);
	let target = queryElement("[data-inspect-start]", HTMLElement);
	let layer = queryElement("#layer", HTMLSelectElement);
	layer.onchange = draw;
	function draw() {
		if (overlay.hidden) return;
		let rect = target.getBoundingClientRect();
		info.textContent = describe(rect);
		Object.assign(box.style, {
			left: `${rect.left}px`,
			top: `${rect.top}px`,
			width: `${rect.width}px`,
			height: `${rect.height}px`,
		});
		info.style.left = "";
		info.style.left = `${Math.max(4, Math.min(rect.left, innerWidth - info.offsetWidth - 4))}px`;
		let top = rect.bottom + 6;
		if (top + info.offsetHeight + 4 >= innerHeight)
			top = Math.max(4, rect.top - info.offsetHeight - 6);
		info.style.top = `${top}px`;
	}

	function describe(rect: DOMRect) {
		if (layer.value === "performance") return performanceInfo();
		if (layer.value === "accessibility") return accessibilityInfo();
		if (layer.value === "html") {
			let clone = target.cloneNode(false);
			return clone instanceof Element ? clone.outerHTML : "";
		}

		let name = target.dataset.component ?? target.localName;
		let size = `${Math.round(rect.width)} × ${Math.round(rect.height)}`;
		if (layer.value === "components") return `<${name} />\n${size}`;

		let style = getComputedStyle(target);
		return [
			`<${name} />  ${size}`,
			`padding: ${style.padding}`,
			`margin: ${style.margin}`,
			`${style.fontFamily.split(",")[0]} ${style.fontSize}`,
			style.color,
		].join("\n");
	}

	function accessibilityInfo() {
		let elements = document.querySelectorAll<HTMLElement>("a[href],button,input,select,[tabindex]");
		let order = [...elements].filter(
			(el) => el.tabIndex >= 0 && el.getClientRects().length && el !== layer && el !== exit,
		);
		let label =
			target.ariaLabel || target.getAttribute("alt") || target.innerText.trim().slice(0, 80);
		return [
			`element: ${target.localName}`,
			`role: ${target.role || "implicit"}`,
			`label: ${label}`,
			`Tab: ${order.indexOf(target) + 1 || "—"}`,
		].join("\n");
	}

	function performanceInfo() {
		let nav = performance.getEntriesByType("navigation")[0];
		if (
			typeof PerformanceNavigationTiming === "undefined" ||
			!(nav instanceof PerformanceNavigationTiming)
		)
			return "Performance data unavailable";

		let resources = performance.getEntriesByType("resource");
		let bytes = nav.transferSize;
		for (let entry of resources) {
			if (entry instanceof PerformanceResourceTiming) bytes += entry.transferSize;
		}
		return [
			`DOM ready: ${Math.round(nav.domContentLoadedEventEnd)} ms`,
			`${resources.length} resources`,
			`Transferred: ${Math.round(bytes / 1024)} KiB`,
		].join("\n");
	}

	function toggle() {
		layer.hidden = overlay.hidden = exit.hidden = !overlay.hidden;
		document.body.classList.toggle("inspecting", !overlay.hidden);
		if (!overlay.hidden) unlock("inspect");
		draw();
	}
	exit.onclick = toggle;
	function close() {
		if (!overlay.hidden) toggle();
	}
	window.addEventListener("keydown", (event) => {
		if (
			event.repeat ||
			event.metaKey ||
			event.ctrlKey ||
			event.altKey ||
			document.querySelector("dialog[open],input:focus,textarea:focus,[contenteditable]:focus")
		)
			return;
		if (
			event.code === "Backquote" ||
			event.key === "~" ||
			(event.key === "Escape" && !overlay.hidden)
		)
			toggle();
	});
	window.addEventListener("pointermove", (event) => {
		if (overlay.hidden || !(event.target instanceof Element)) return;
		let node = event.target.closest<HTMLElement>(TARGETS);
		if (node && node !== target) {
			target = node;
			draw();
		}
	});
	document.addEventListener("focusin", (event) => {
		if (
			!overlay.hidden &&
			event.target instanceof HTMLElement &&
			event.target.closest("[data-inspect-region]") &&
			event.target !== layer &&
			event.target !== exit
		) {
			target = event.target;
			draw();
		}
	});
	window.addEventListener("resize", draw);
	window.addEventListener("scroll", draw);
	return { toggle, close };
}
