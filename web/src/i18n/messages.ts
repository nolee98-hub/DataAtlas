import { isLocale, type Locale } from "@/i18n/locales";
import type { Messages } from "@/i18n/message-types";
import { en } from "@/i18n/catalogs/en";
import { ja } from "@/i18n/catalogs/ja";
import { zhHans } from "@/i18n/catalogs/zh-Hans";
import { zhHantHk } from "@/i18n/catalogs/zh-Hant-HK";

export type { Messages } from "@/i18n/message-types";

const CATALOGS: Record<Locale, Messages> = {
  en,
  "zh-Hant-HK": zhHantHk,
  ja,
  "zh-Hans": zhHans,
};

export function getMessages(locale: Locale): Messages {
  if (!isLocale(locale)) {
    throw new Error(`Unknown locale: ${String(locale)}`);
  }
  const messages = CATALOGS[locale];
  if (!messages) {
    throw new Error(`Unknown locale: ${locale}`);
  }
  return messages;
}

export function fill(
  template: string,
  vars: Record<string, string | number>,
): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) => {
    const value = vars[key];
    return value === undefined ? match : String(value);
  });
}
