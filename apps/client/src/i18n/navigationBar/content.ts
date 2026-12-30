import type { TLink } from "#app/components/navigationBar/types.ts";

export let content = {
	links: [
		{
			id: "home",
			type: "icon",
			url: "/",
			icon: "home",
			isActive: true,
		},
		{
			id: "cv",
			type: "text",
			url: "/cv",
			label: "CV",
			isActive: false,
		},
	] satisfies TLink[],
};
