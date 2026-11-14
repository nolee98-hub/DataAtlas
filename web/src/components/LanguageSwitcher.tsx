"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { LOCALES, isLocale, switchLocaleHref, type Locale } from "@/i18n/locales";
import type { Messages } from "@/i18n/messages";

const LOCALE_NAME: Record<Locale, keyof Messages["common"]> = {
  en: "langNameEn",
  "zh-Hant-HK": "langNameZhHantHk",
  ja: "langNameJa",
  "zh-Hans": "langNameZhHans",
};

export function LanguageSwitcher({
  locale,
  messages,
}: {
  locale: Locale;
  messages: Messages;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();

  return (
    <label className="lang-switch">
      <select
        aria-label={messages.common.language}
        value={locale}
        onChange={(event) => {
          const next = event.target.value;
          if (!isLocale(next) || next === locale) return;
          router.push(switchLocaleHref(pathname, searchParams.toString(), next));
        }}
      >
        {LOCALES.map((id) => (
          <option key={id} value={id}>
            {messages.common[LOCALE_NAME[id]]}
          </option>
        ))}
      </select>
    </label>
  );
}
