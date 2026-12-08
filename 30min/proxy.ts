import { NextResponse, type NextRequest } from "next/server";
import { defaultLang, isLang } from "./app/langs";

// Every page lives under /mn or /en. A request without a locale is sent to the visitor's last choice (cookie) or Mongolian.
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (isLang(pathname.split("/")[1])) return;
  const cookie = request.cookies.get("lang")?.value;
  const url = request.nextUrl.clone();
  url.pathname = `/${isLang(cookie) ? cookie : defaultLang}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(url);
}

export const config = {
  // Skip Next internals and anything with a file extension (images, icon.svg, robots, ...).
  matcher: ["/((?!_next|.*\\..*).*)"],
};
