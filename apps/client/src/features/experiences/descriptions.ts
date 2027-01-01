import { descriptions as de } from "./de.ts";
import { descriptions as en } from "./en.ts";
import { descriptions as es } from "./es.ts";
import { descriptions as fr } from "./fr.ts";
import { descriptions as ja } from "./ja.ts";
import { descriptions as ru } from "./ru.ts";
import { descriptions as sr } from "./sr.ts";
import { descriptions as ar } from "./ar.ts";
import type { TLocale } from "#app/i18n/types.ts";

export const descriptions = { en, ru, sr, de, fr, es, ja, ar } satisfies Record<TLocale, typeof en>;
