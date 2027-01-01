import * as en from "./en.ts";
import * as ru from "./ru.ts";
import type { TLocale } from "#app/i18n/types.ts";

export const profiles = { en, ru } satisfies Record<TLocale, typeof en>;
