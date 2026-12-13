import { NextRequest, NextResponse } from "next/server";
import { localizedPath, locales } from "./lib/routes";
import type { Locale } from "./lib/types";

export function middleware(request: NextRequest) {
  const raw = request.nextUrl.pathname.split("/")[1];
  const locale: Locale = locales.includes(raw as Locale) ? raw as Locale : "es";
  if (locales.includes(raw as Locale)) {
    const canonicalPath = localizedPath(request.nextUrl.pathname, locale);
    if (canonicalPath !== request.nextUrl.pathname) {
      const url = request.nextUrl.clone();
      url.pathname = canonicalPath;
      return NextResponse.redirect(url, 308);
    }
  }
  const headers = new Headers(request.headers);
  headers.set("x-site-locale", locale);
  return NextResponse.next({ request: { headers } });
}

export const config = { matcher: ["/((?!api|_next|.*\\..*).*)"] };
