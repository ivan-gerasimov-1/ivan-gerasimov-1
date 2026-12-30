import type { TLink } from "#app/components/navigationBar/types.ts";

export const content = {
	links: [
		{
			id: "home",
			type: "icon",
			url: "/",
			icon: "home",
			label: "Home",
		},
		{
			id: "cv",
			type: "text",
			url: "/cv",
			label: "CV",
		},
	] as const satisfies readonly TLink[],
};
