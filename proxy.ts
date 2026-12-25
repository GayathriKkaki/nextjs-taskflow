import { NextResponse } from "next/server";

import type { NextRequest } from "next/server";

export function proxy(request: NextRequest) {
  const authCookie = request.cookies.get("demo-auth")?.value;

  const isLoggedIn = authCookie === "true";

  const isDashboardRoute = request.nextUrl.pathname.startsWith(
    "/proxy-demo/dashboard"
  );

  if (isDashboardRoute && !isLoggedIn) {
    return NextResponse.redirect(new URL("/proxy-demo/login", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/proxy-demo/dashboard/:path*"],
};
