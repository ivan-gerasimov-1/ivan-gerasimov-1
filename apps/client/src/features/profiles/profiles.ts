import * as de from "./de.ts";
import * as en from "./en.ts";
import * as ru from "./ru.ts";
import * as sr from "./sr.ts";
import type { TLocale } from "#app/i18n/types.ts";

export const profiles = { en, ru, sr, de } satisfies Record<TLocale, typeof en>;
