import * as de from "./de.ts";
import * as en from "./en.ts";
import * as es from "./es.ts";
import * as fr from "./fr.ts";
import * as ja from "./ja.ts";
import * as ru from "./ru.ts";
import * as sr from "./sr.ts";
import * as ar from "./ar.ts";
import type { TLocale } from "#app/i18n/types.ts";

export const profiles = { en, ru, sr, de, fr, es, ja, ar } satisfies Record<TLocale, typeof en>;
