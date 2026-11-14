import { describe, expect, it } from "vitest";
import {
  DEFAULT_LOCALE,
  LOCALES,
  htmlLang,
  isLocale,
  localePath,
  localeRedirectPath,
  parseLocale,
  stripLocalePrefix,
  switchLocaleHref,
} from "@/i18n/locales";

describe("parseLocale", () => {
  it("accepts the four locked locale ids", () => {
    expect(LOCALES).toEqual(["en", "zh-Hant-HK", "ja", "zh-Hans"]);
    expect(DEFAULT_LOCALE).toBe("en");
    for (const locale of LOCALES) {
      expect(parseLocale(locale)).toBe(locale);
      expect(isLocale(locale)).toBe(true);
    }
  });

  it("rejects unknown, partial, and differently cased ids", () => {
    for (const raw of ["", "fr", "en-US", "zh", "zh-HK", "zh-TW", "EN", "JA"]) {
      expect(parseLocale(raw)).toBeNull();
      expect(isLocale(raw)).toBe(false);
    }
  });
});

describe("localePath", () => {
  it("prefixes a path with the locale segment", () => {
    expect(localePath("ja", "/sources/x")).toBe("/ja/sources/x");
    expect(localePath("zh-Hant-HK", "/")).toBe("/zh-Hant-HK");
    expect(localePath("en", "/sources/HK-MOB-002")).toBe(
      "/en/sources/HK-MOB-002",
    );
  });

  it("does not stack a locale that is already on the path", () => {
    expect(localePath("en", "/ja/sources/x")).toBe("/en/sources/x");
  });
});

describe("stripLocalePrefix", () => {
  it("splits a known locale from the rest of the path", () => {
    expect(stripLocalePrefix("/ja/sources/x")).toEqual({
      locale: "ja",
      path: "/sources/x",
    });
    expect(stripLocalePrefix("/zh-Hans")).toEqual({
      locale: "zh-Hans",
      path: "/",
    });
  });

  it("leaves an unprefixed path intact", () => {
    expect(stripLocalePrefix("/sources/x")).toEqual({
      locale: null,
      path: "/sources/x",
    });
    expect(stripLocalePrefix("/")).toEqual({ locale: null, path: "/" });
  });
});

describe("localeRedirectPath", () => {
  it("sends bare discover and detail paths to the default locale", () => {
    expect(localeRedirectPath("/")).toBe("/en");
    expect(localeRedirectPath("/sources/HK-MOB-002")).toBe(
      "/en/sources/HK-MOB-002",
    );
    expect(localeRedirectPath("/sources")).toBe("/en/sources");
  });

  it("leaves a valid locale path and static assets alone", () => {
    expect(localeRedirectPath("/en")).toBeNull();
    expect(localeRedirectPath("/zh-Hant-HK/sources/x")).toBeNull();
    expect(localeRedirectPath("/ja")).toBeNull();
    expect(localeRedirectPath("/zh-Hans/sources/x")).toBeNull();
    expect(localeRedirectPath("/_next/static/chunk.js")).toBeNull();
    expect(localeRedirectPath("/favicon.ico")).toBeNull();
  });

  it("replaces an invalid locale segment with the default locale", () => {
    expect(localeRedirectPath("/fr")).toBe("/en");
    expect(localeRedirectPath("/fr/sources/x")).toBe("/en/sources/x");
  });
});

describe("switchLocaleHref", () => {
  it("replaces the locale segment and keeps the path and query", () => {
    expect(switchLocaleHref("/ja/sources/x", "q=Hong+Kong", "zh-Hans")).toBe(
      "/zh-Hans/sources/x?q=Hong+Kong",
    );
    expect(switchLocaleHref("/en", "region=East+Asia", "zh-Hant-HK")).toBe(
      "/zh-Hant-HK?region=East+Asia",
    );
    expect(switchLocaleHref("/en/sources/x", "", "ja")).toBe("/ja/sources/x");
  });
});

describe("htmlLang", () => {
  it("maps locale ids onto BCP 47 language tags", () => {
    expect(htmlLang("en")).toBe("en");
    expect(htmlLang("zh-Hant-HK")).toBe("zh-Hant");
    expect(htmlLang("ja")).toBe("ja");
    expect(htmlLang("zh-Hans")).toBe("zh-Hans");
  });
});
