import type { TLocale } from "#app/i18n/types.ts";

export const momContent = {
	en: {
		command: "Toggle Mom Mode",
		role: "Programmer. Yes, still on the computer.",
		description:
			"I make programs that work on the internet. Sometimes they even work without it. After ten years I’ve also learned how to help other programmers. Pick a company and I’ll tell you about it.",
		cv: "Résumé for Aunt Lena",
	},
	ar: {
		command: "تشغيل وضع «ماما» أو إيقافه",
		role: "مبرمج. نعم، ما زلت أمام الكمبيوتر.",
		description:
			"أصنع برامج تعمل على الإنترنت، وأحيانًا تعمل حتى من دونه! وبعد عشر سنوات، تعلّمت أيضًا كيف أساعد مبرمجين آخرين. اختاري شركة وسأحكي لكِ عن عملي فيها.",
		cv: "السيرة الذاتية للخالة لينا (بالإنجليزية)",
	},
	ja: {
		command: "お母さんモードを切り替える",
		role: "プログラマーだよ。うん、今もパソコンの前。",
		description:
			"インターネットで動くプログラムを作ってるんだ。ネットにつながってなくても動くものもあるよ。10年やってるうちに、ほかのプログラマーの手助けもできるようになったよ。会社を選んでみて。そこで何をしてたか話すね。",
		cv: "レーナおばさんに見せる職務経歴書（英語版PDF）",
	},
	es: {
		command: "Activar o desactivar el modo mamá",
		role: "Programador. Sí, sigo con el ordenador.",
		description:
			"Hago programas que funcionan por internet. A veces hasta funcionan sin conexión. En diez años también he aprendido a echar una mano a otros programadores. Elige una empresa y te cuento qué hacía allí.",
		cv: "Currículum para la tía Lena (en inglés)",
	},
	de: {
		command: "Mama-Modus ein- oder ausschalten",
		role: "Programmierer. Ja, ich sitze immer noch am Computer.",
		description:
			"Ich schreibe Programme, die im Internet laufen. Manchmal laufen sie sogar ohne Internet. Nach zehn Jahren weiß ich auch, wie ich anderen Programmierern helfen kann. Such dir eine Firma aus, dann erzähle ich dir davon.",
		cv: "Lebenslauf für Tante Lena",
	},
	fr: {
		command: "Activer ou désactiver le mode Maman",
		role: "Programmeur. Oui, toujours devant l’ordinateur.",
		description:
			"Je crée des programmes qui fonctionnent sur Internet. Parfois, ils fonctionnent même sans Internet. En dix ans, j’ai aussi appris à aider les autres programmeurs. Choisis une entreprise et je te raconterai ce que j’y faisais.",
		cv: "CV pour tante Léna (en anglais)",
	},
	sr: {
		command: "Укључи или искључи режим за маму",
		role: "Програмер. Да, још увек сам за рачунаром.",
		description:
			"Правим програме који раде на интернету. Понекад раде и без њега. За десет година научио сам и како да помогнем другим програмерима. Изабери фирму па ћу ти причати о њој.",
		cv: "Биографија за тетка Лену",
	},
	ru: {
		command: "Режим для мамы · Mom Mode",
		role: "Программист. Да, всё ещё за компьютером.",
		description:
			"Я делаю программы, которые работают в интернете. Иногда они работают даже без интернета. За десять лет научился ещё и помогать другим программистам. Нажми на название компании — расскажу, чем там занимался.",
		cv: "Резюме для тёти Лены",
	},
} satisfies Record<TLocale, Record<"command" | "role" | "description" | "cv", string>>;
