import { NextResponse } from "next/server";

const CANONICAL_HOST = "hrtisevremodel.com";
const CANONICAL_ORIGIN = "https://hrtisevremodel.com";

export function middleware(request) {
  const rawHost =
    request.headers.get("x-forwarded-host") ||
    request.headers.get("host") ||
    request.nextUrl.hostname ||
    "";

  const host = rawHost.split(",")[0].trim().split(":")[0].toLowerCase();

  if (
    !host ||
    host === CANONICAL_HOST ||
    host === "localhost" ||
    host === "127.0.0.1"
  ) {
    return NextResponse.next();
  }

  const shouldRedirect =
    host.endsWith(".amplify.app") ||
    host.endsWith(".amplifyapp.com") ||
    host === "www.hrtisevremodel.com" ||
    host === "hritsevremodel.com" ||
    host === "www.hritsevremodel.com";

  if (shouldRedirect) {
    const pathname = request.nextUrl.pathname || "/";
    const search = request.nextUrl.search || "";
    const destination = new URL(`${pathname}${search}`, CANONICAL_ORIGIN);

    const response = NextResponse.redirect(destination, 301);
    response.headers.set("X-Robots-Tag", "noindex, nofollow");
    return response;
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|api/).*)"],
};
