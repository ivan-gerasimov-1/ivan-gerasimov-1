import type { TCompanyId } from "./types.ts";
import type { TLocale } from "#app/i18n/types.ts";

export const labelsByLocale = {
	en: {
		present: "Present",
		shortPresent: "Present",
		timeMachine: "Time machine",
		fullCv: "Full CV",
	},
	de: {
		present: "heute",
		shortPresent: "heute",
		timeMachine: "Zeitmaschine",
		fullCv: "Vollständiger Lebenslauf",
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
