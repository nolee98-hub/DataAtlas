import type { Metadata } from "next";
import { Source_Sans_3 } from "next/font/google";
import { headers } from "next/headers";
import { DEFAULT_LOCALE, htmlLang, parseLocale } from "@/i18n/locales";
import "./globals.css";

const sourceSans = Source_Sans_3({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "KnowTheShape — Access Evaluation",
  description:
    "Evaluate Asia and Southeast Asia data sources before you connect. BYOK. Sample catalog in Phase 1.",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const headerList = await headers();
  const locale = parseLocale(headerList.get("x-locale") ?? "") ?? DEFAULT_LOCALE;
  return (
    <html lang={htmlLang(locale)}>
      <body className={sourceSans.variable}>{children}</body>
    </html>
  );
}
