import type { TCompanyId } from "./types.ts";
import type { TLocale } from "#app/i18n/types.ts";

export const labelsByLocale = {
	en: {
		present: "Present",
		shortPresent: "Present",
		timeMachine: "Time machine",
		fullCv: "Full CV",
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
