export function registerConsoleCommands() {
	Object.assign(window, {
		ivan: {
			about: () => profile("me"),
			experience: () => profile("experience"),
			contact: () => profile("contacts"),
			theme,
			secrets: () =>
				"⌘/Ctrl K · ~ Inspector · type matrix in the palette · /changelog · /api/me.json",
		},
	});

	console.info(
		"%c< i / >  gerasimov.dev\n%civan.about() · ivan.experience() · ivan.contact() · ivan.theme() · ivan.secrets()",
		"color:#2bbfa8;font:bold 18px monospace",
		"font:12px monospace",
	);
}

async function profile(resource: string) {
	let response = await fetch(`/api/${resource}.json`);
	if (!response.ok) throw new Error(response.statusText);
	return response.json();
}

function theme(name?: string) {
	let options = [...document.querySelectorAll<HTMLButtonElement>("[data-choice]:not([hidden])")];
	let requested = name?.toLowerCase();
	let option = options.find((item) => item.dataset.choice?.toLowerCase() === requested);
	if (!option) return options.map((item) => item.dataset.choice);

	option.click();
	return option.dataset.choice;
}
