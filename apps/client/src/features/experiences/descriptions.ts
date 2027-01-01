import { descriptions as en } from "./en.ts";
import { descriptions as ru } from "./ru.ts";
import type { TLocale } from "#app/i18n/types.ts";

export const descriptions = { en, ru } satisfies Record<TLocale, typeof en>;
