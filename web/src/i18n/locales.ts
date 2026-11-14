export const LOCALES = ["en", "zh-Hant-HK", "ja", "zh-Hans"] as const;

export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "en";

const HTML_LANG: Record<Locale, string> = {
  en: "en",
  "zh-Hant-HK": "zh-Hant",
  ja: "ja",
  "zh-Hans": "zh-Hans",
};

export function isLocale(value: string): value is Locale {
  return (LOCALES as readonly string[]).includes(value);
}

export function parseLocale(raw: string): Locale | null {
  return isLocale(raw) ? raw : null;
}

export function htmlLang(locale: Locale): string {
  return HTML_LANG[locale];
}

export function stripLocalePrefix(pathname: string): {
  locale: Locale | null;
  path: string;
} {
  const pathOnly = pathname.split("?")[0] ?? pathname;
  const normalized = pathOnly.startsWith("/") ? pathOnly : `/${pathOnly}`;
  const segments = normalized.split("/");
  const head = segments[1] ?? "";
  if (head && isLocale(head)) {
    const rest = segments.slice(2).join("/");
    return { locale: head, path: rest ? `/${rest}` : "/" };
  }
  return { locale: null, path: normalized || "/" };
}

export function localePath(locale: Locale, path: string): string {
  const { path: stripped } = stripLocalePrefix(path);
  if (stripped === "/") return `/${locale}`;
  return `/${locale}${stripped}`;
}

export function localeRedirectPath(pathname: string): string | null {
  if (pathname.startsWith("/_next") || pathname.startsWith("/api")) return null;
  if (/\.[a-zA-Z0-9]+$/.test(pathname)) return null;

  const { locale } = stripLocalePrefix(pathname);
  if (locale) return null;

  const segments = pathname.split("/").filter(Boolean);
  const first = segments[0];
  if (!first) return `/${DEFAULT_LOCALE}`;
  if (first === "sources") return localePath(DEFAULT_LOCALE, pathname);

  const rest = segments.slice(1);
  return localePath(DEFAULT_LOCALE, rest.length ? `/${rest.join("/")}` : "/");
}

export function switchLocaleHref(
  pathname: string,
  search: string,
  next: Locale,
): string {
  const { path } = stripLocalePrefix(pathname);
  const href = localePath(next, path);
  const query = search.startsWith("?") ? search.slice(1) : search;
  return query ? `${href}?${query}` : href;
}
