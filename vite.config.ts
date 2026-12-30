import { defineConfig } from "vite-plus";

export default defineConfig({
	fmt: {
		useTabs: true,
		tabWidth: 2,
		semi: true,
		singleQuote: false,
		trailingComma: "all",
		sortTailwindcss: {
			stylesheet: "./apps/client/src/styles/global.css",
			attributes: ["class:list"],
			functions: ["cn"],
		},
	},
	lint: {
		// Astro content mappers require tsc --runExternalCode.
		rules: { "prefer-const": "error" },
	},
});
