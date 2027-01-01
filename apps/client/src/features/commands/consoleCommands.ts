import type { createThemes } from "../themes/themes.ts";

type TThemes = Pick<ReturnType<typeof createThemes>, "available" | "select">;

export function registerConsoleCommands(themes: TThemes) {
	Object.assign(window, {
		ivan: {
			about() {
				return profile("me");
			},
			experience() {
				return profile("experience");
			},
			contact() {
				return profile("contacts");
			},
			theme(name?: string) {
				return theme(themes, name);
			},
			secrets() {
				return "⌘/Ctrl K · ~ Inspector · type matrix in the palette · /changelog · /api/me.json";
			},
		},
	});

	console.info(
		"%c< i / >  gerasimov.dev\n%civan.about() · ivan.experience() · ivan.contact() · ivan.theme() · ivan.secrets()",
		"color:#2bbfa8;font:bold 18px monospace",
		"font:12px monospace",
	);
}

async function profile(resource: "me" | "experience" | "contacts") {
	let response = await fetch(`/api/${resource}.json`);
	if (!response.ok) throw new Error(response.statusText);
	return response.json();
}

function theme(themes: TThemes, name?: string) {
	let options = themes.available();
	let requested = name?.toLowerCase();
	let option = options.find((item) => item.toLowerCase() === requested);
	if (!option) return options;

	themes.select(option);
	return option;
}
