import * as en from "./en.ts";
import * as ru from "./ru.ts";
import * as sr from "./sr.ts";
import type { TLocale } from "#app/i18n/types.ts";

export const resumes = { en, ru, sr } satisfies Record<TLocale, typeof en>;
