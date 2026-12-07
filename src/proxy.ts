import { auth } from "@/auth";
import { NextResponse } from "next/server";

/** Route redirects are an early UX gate; sensitive APIs also authorize in-handler. */
export const proxy = auth((request) => {
  const { pathname } = request.nextUrl;
  const session = request.auth;
  const role = session?.user?.role;

  if (pathname.startsWith("/api/admin")) {
    if (!session || role !== "admin") {
      return NextResponse.json(
        { error: session ? "Administrator access required" : "Authentication required" },
        { status: session ? 403 : 401 }
      );
    }
    return NextResponse.next();
  }

  if (pathname.startsWith("/admin")) {
    if (!session) {
      const url = new URL("/account/login", request.url);
      url.searchParams.set("next", pathname);
      return NextResponse.redirect(url);
    }
    if (role !== "admin") {
      const url = new URL("/access-denied", request.url);
      url.searchParams.set("next", pathname);
      return NextResponse.redirect(url);
    }
  }

  if (pathname.startsWith("/account") && pathname !== "/account/login" && pathname !== "/account/register" && pathname !== "/account/reset-password") {
    if (!session) {
      const url = new URL("/account/login", request.url);
      url.searchParams.set("next", pathname);
      return NextResponse.redirect(url);
    }
  }

  return NextResponse.next();
});

export const config = {
  matcher: ["/admin/:path*", "/account", "/account/:path*", "/api/admin/:path*"],
};
