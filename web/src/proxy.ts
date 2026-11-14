import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import {
  DEFAULT_LOCALE,
  localeRedirectPath,
  stripLocalePrefix,
} from "@/i18n/locales";

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const target = localeRedirectPath(pathname);
  if (target) {
    const url = request.nextUrl.clone();
    url.pathname = target;
    return NextResponse.redirect(url);
  }

  const { locale } = stripLocalePrefix(pathname);
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-locale", locale ?? DEFAULT_LOCALE);
  return NextResponse.next({ request: { headers: requestHeaders } });
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\..*).*)"],
};
