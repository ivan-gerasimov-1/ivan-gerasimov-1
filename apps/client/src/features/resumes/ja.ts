import type { TResumeDetails, TSectionTitle } from "./types.ts";
import type { TPageMeta } from "#app/i18n/types.ts";

export const meta: TPageMeta = {
	description:
		"Ivan Gerasimovの職務経歴書。Fundraise Up、Connio、ARMでのプロダクト開発経験、技術スキル、学歴、連絡先を掲載しています。",
	title: "Ivan Gerasimov | 職務経歴書",
};

export const sectionTitle: TSectionTitle = {
	about: "自己紹介",
	languages: "言語",
	employmentHistory: "職務経歴",
	skills: "スキル",
	education: "学歴",
	additionalActivities: "その他の活動",
};

export const content: TResumeDetails = {
	languages: [
		{
			name: "ロシア語",
			level: "母語",
		},
		{
			name: "英語",
			level: "ビジネスレベル",
		},
	],

	additionalActivities: [
		{
			company: "SPB Frontend",
			position: "勉強会の運営",
			years: "2019 — 2022",
			summary: `SPB Frontendのメンバーとして、フロントエンド開発者向けの勉強会を6回以上開催。毎回100〜200人が参加しました。`,
		},
	],

	education: [
		{
			institution: "サマラ国立航空宇宙大学 応用数学・情報科学専攻",
			years: "2009—2013",
		},
		{
			institution: "サマラ国立航空宇宙リツェイ",
			years: "2007—2009",
		},
	],
};
