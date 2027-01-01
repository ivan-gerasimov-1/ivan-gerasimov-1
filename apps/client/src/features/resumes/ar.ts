import type { TResumeDetails, TSectionTitle } from "./types.ts";
import type { TPageMeta } from "#app/i18n/types.ts";
export const meta: TPageMeta = {
	description:
		"السيرة الذاتية لإيفان غيراسيموف: خبرتي في هندسة المنتجات البرمجية لدى Fundraise Up وConnio وARM، ومهاراتي التقنية ومؤهلاتي العلمية وطرق التواصل معي.",
	title: "إيفان غيراسيموف | السيرة الذاتية",
};
export const sectionTitle: TSectionTitle = {
	about: "نبذة عني",
	languages: "اللغات",
	employmentHistory: "الخبرة المهنية",
	skills: "المهارات",
	education: "التعليم",
	additionalActivities: "أنشطة إضافية",
};
export const content: TResumeDetails = {
	languages: [
		{ name: "الروسية", level: "اللغة الأم" },
		{ name: "الإنجليزية", level: "إجادة مهنية" },
	],
	additionalActivities: [
		{
			company: "SPB Frontend",
			position: "منظّم لقاءات",
			years: "2019 — 2022",
			summary:
				"نظّمت ضمن فريق SPB Frontend أكثر من خمسة لقاءات لمطوّري الواجهات الأمامية، حضر كلًّا منها ما بين 100 و200 مشارك.",
		},
	],
	education: [
		{
			institution: "جامعة سامارا الحكومية للطيران والفضاء، الرياضيات التطبيقية وعلوم الحاسوب",
			years: "2009—2013",
		},
		{ institution: "ثانوية سامارا الحكومية للطيران والفضاء", years: "2007—2009" },
	],
};
