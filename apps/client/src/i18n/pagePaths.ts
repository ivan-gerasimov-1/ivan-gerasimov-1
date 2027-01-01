import { ELocale } from "./types.ts";

export function getStaticPaths() {
	return [{ params: { lang: undefined } }, { params: { lang: ELocale.Russian } }];
}
