import type { TCompanyId } from "./types.ts";
import type { TLocale } from "#app/i18n/types.ts";

export const labelsByLocale = {
	en: {
		present: "Present",
		shortPresent: "Present",
		timeMachine: "Time machine",
		fullCv: "Full CV",
	},
	ar: {
		present: "حتى الآن",
		shortPresent: "الآن",
		timeMachine: "آلة الزمن",
		fullCv: "السيرة الذاتية الكاملة",
	},
	ja: {
		present: "現在",
		shortPresent: "現在",
		timeMachine: "タイムマシン",
		fullCv: "職務経歴書を見る",
	},
	es: {
		present: "Actualidad",
		shortPresent: "Hoy",
		timeMachine: "Máquina del tiempo",
		fullCv: "CV completo",
	},
	de: {
		present: "heute",
		shortPresent: "heute",
		timeMachine: "Zeitmaschine",
		fullCv: "Vollständiger Lebenslauf",
	},
	fr: {
		present: "aujourd’hui",
		shortPresent: "à ce jour",
		timeMachine: "Machine à remonter le temps",
		fullCv: "CV complet",
	},
	sr: {
		present: "До данас",
		shortPresent: "данас",
		timeMachine: "Времеплов",
		fullCv: "Цела биографија",
	},
	ru: {
		present: "По настоящее время",
		shortPresent: "н. в.",
		timeMachine: "Машина времени",
		fullCv: "Полное резюме",
	},
} satisfies Record<TLocale, Record<"present" | "shortPresent" | "timeMachine" | "fullCv", string>>;

export const plain = {
	en: {
		fundraiseUp:
			"I helped charities accept donations in different languages and led a team of five.",
		connio: "I built screens that let people see what their machines are doing.",
		arm: "I worked on a way to manage lots of devices without swapping SIM cards by hand.",
		efResearch:
			"I worked on custom software. Other companies told us what they needed and we built it.",
		postcardAndTag: "I worked on services for travellers and hotels.",
	},
	ar: {
		fundraiseUp: "ساعدت الجمعيات الخيرية على تلقّي التبرعات بلغات مختلفة، وقدت فريقًا من خمسة أشخاص.",
		connio: "صمّمت شاشات تتيح للناس متابعة ما تفعله آلاتهم.",
		arm: "عملت على طريقة لإدارة عدد كبير من الأجهزة من دون الحاجة إلى تبديل شرائح الاتصال يدويًا.",
		efResearch: "كنت أعمل على برامج حسب الطلب. تخبرنا الشركات بما تحتاج إليه، فنصنعه لها.",
		postcardAndTag: "عملت على خدمات للمسافرين والفنادق.",
	},
	ja: {
		fundraiseUp:
			"慈善団体がいろんな言葉で寄付を受け付けられるようにしたんだ。5人のチームもまとめてたよ。",
		connio: "機械が今どう動いているか、ひと目でわかる画面を作ったよ。",
		arm: "SIMカードをいちいち手で入れ替えなくても、たくさんの機器をまとめて管理できる仕組みを作ってたんだ。",
		efResearch:
			"ほかの会社から「こんなものが欲しい」って話を聞いて、それに合わせてソフトを作ってたよ。",
		postcardAndTag: "旅行する人やホテルのためのサービスを作ってたよ。",
	},
	es: {
		fundraiseUp:
			"Ayudé a organizaciones benéficas a recibir donaciones en varios idiomas y dirigí un equipo de cinco personas.",
		connio: "Creé pantallas para que la gente pudiera ver qué hacían sus máquinas.",
		arm: "Trabajé en una forma de gestionar muchos dispositivos sin tener que cambiar las tarjetas SIM a mano.",
		efResearch:
			"Hacía programas a medida. Otras empresas nos contaban qué necesitaban y nosotros lo creábamos.",
		postcardAndTag: "Trabajé en servicios para viajeros y hoteles.",
	},
	de: {
		fundraiseUp:
			"Ich habe Hilfsorganisationen geholfen, Spenden in mehreren Sprachen entgegenzunehmen, und ein fünfköpfiges Team geleitet.",
		connio:
			"Ich habe Benutzeroberflächen entwickelt, auf denen man sieht, was die eigenen Maschinen gerade machen.",
		arm: "Ich habe daran mitgearbeitet, dass man viele Geräte verwalten kann, ohne die SIM-Karten von Hand wechseln zu müssen.",
		efResearch:
			"Ich habe maßgeschneiderte Software entwickelt. Andere Firmen haben uns gesagt, was sie brauchen, und wir haben es für sie gebaut.",
		postcardAndTag: "Ich habe an Onlineangeboten für Reisende und Hotels gearbeitet.",
	},
	fr: {
		fundraiseUp:
			"J’ai aidé des associations à recueillir des dons en plusieurs langues et j’ai dirigé une équipe de cinq personnes.",
		connio: "J’ai créé des écrans où l’on peut voir ce que font les machines.",
		arm: "J’ai travaillé sur un moyen de gérer beaucoup d’appareils sans avoir à changer les cartes SIM à la main.",
		efResearch:
			"Je faisais des logiciels sur mesure. Les entreprises nous disaient ce dont elles avaient besoin et on le leur fabriquait.",
		postcardAndTag: "J’ai travaillé sur des services pour les voyageurs et les hôtels.",
	},
	sr: {
		fundraiseUp:
			"Помагао сам добротворним организацијама да примају донације на више језика. Водио сам тим од пет људи.",
		connio: "Правио сам екране на којима се види шта се дешава са повезаним уређајима.",
		arm: "Радио сам на програму за управљање великим бројем уређаја без ручне замене SIM картица.",
		efResearch:
			"Правио сам програме по наруџбини. Друге фирме би нам рекле шта им треба, а ми бисмо то направили.",
		postcardAndTag: "Правио сам сервисе за путнике и хотеле.",
	},
	ru: {
		fundraiseUp:
			"Помогал благотворительным организациям принимать пожертвования на разных языках. Руководил командой из пяти человек.",
		connio: "Делал экраны, на которых видно, что происходит с подключёнными приборами.",
		arm: "Работал над программой, чтобы не приходилось вручную менять симки в каждом устройстве.",
		efResearch:
			"Делал программы на заказ. Другие компании рассказывали, что им нужно, а мы это собирали.",
		postcardAndTag: "Делал сервисы для путешественников и гостиниц.",
	},
} satisfies Record<TLocale, Record<TCompanyId, string>>;
