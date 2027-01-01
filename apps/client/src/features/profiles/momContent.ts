import type { TLocale } from "#app/i18n/types.ts";

export const momContent = {
	en: {
		command: "Toggle Mom Mode",
		role: "Programmer. Yes, still on the computer.",
		description:
			"I make programs that work on the internet. Sometimes they even work without it. After ten years I’ve also learned how to help other programmers. Pick a company and I’ll tell you about it.",
		cv: "Résumé for Aunt Lena",
	},
	ru: {
		command: "Режим для мамы · Mom Mode",
		role: "Программист. Да, всё ещё за компьютером.",
		description:
			"Я делаю программы, которые работают в интернете. Иногда они работают даже без интернета. За десять лет научился ещё и помогать другим программистам. Нажми на название компании — расскажу, чем там занимался.",
		cv: "Резюме для тёти Лены",
	},
} satisfies Record<TLocale, Record<"command" | "role" | "description" | "cv", string>>;
