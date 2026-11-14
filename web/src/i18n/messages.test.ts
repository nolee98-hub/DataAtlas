import { describe, expect, it } from "vitest";
import { LOCALES, type Locale } from "@/i18n/locales";
import { getMessages } from "@/i18n/messages";

function leafPaths(value: unknown, prefix = ""): string[] {
  if (value === null || typeof value !== "object") return [prefix];
  return Object.entries(value as Record<string, unknown>).flatMap(
    ([key, child]) => leafPaths(child, prefix ? `${prefix}.${key}` : key),
  );
}

describe("getMessages", () => {
  it("returns a complete catalog for every locked locale", () => {
    const english = getMessages("en");
    const expected = leafPaths(english).sort();
    expect(expected.length).toBeGreaterThan(20);

    for (const locale of LOCALES) {
      const messages = getMessages(locale);
      const paths = leafPaths(messages).sort();
      expect(paths).toEqual(expected);
      for (const path of paths) {
        const value = path.split(".").reduce<unknown>((node, key) => {
          return (node as Record<string, unknown>)[key];
        }, messages);
        expect(typeof value).toBe("string");
        expect((value as string).trim().length).toBeGreaterThan(0);
      }
    }
  });

  it("throws when the locale is not one of the four catalogs", () => {
    expect(() => getMessages("fr" as Locale)).toThrow(/Unknown locale/);
    expect(() => getMessages("en-US" as Locale)).toThrow(/Unknown locale/);
  });

  it("does not ship the English chrome again under the other locales", () => {
    const en = getMessages("en");
    expect(getMessages("ja").discover.heroTitle).not.toBe(en.discover.heroTitle);
    expect(getMessages("zh-Hant-HK").discover.heroTitle).not.toBe(
      en.discover.heroTitle,
    );
    expect(getMessages("zh-Hans").discover.heroTitle).not.toBe(
      en.discover.heroTitle,
    );
    expect(getMessages("zh-Hans").discover.heroTitle).not.toBe(
      getMessages("zh-Hant-HK").discover.heroTitle,
    );
    expect(getMessages("ja").detail.startRequest).not.toBe(
      en.detail.startRequest,
    );
  });
});
