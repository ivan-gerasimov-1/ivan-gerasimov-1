export function registerConsoleCommands(
	theme: (name?: string) => string | string[],
	keyword: string,
) {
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
			theme,
			secrets() {
				return `⌘/Ctrl K · ~ Inspector · type ${keyword} in the palette · /changelog · /api/me.json`;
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
	if (!response.ok) {
		throw new Error(response.statusText);
	}
	return response.json();
}
