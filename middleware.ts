import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { verifyToken } from "./lib/jwt";

export async function middleware(req: NextRequest) {
  const token = req.cookies.get("token")?.value;
  const url = req.nextUrl.clone();

  const protectedRoutes = ["/dashboard"];

  // If path starts with any protected route:
  const isProtected = protectedRoutes.some((p) =>
    url.pathname.startsWith(p)
  );

  if (isProtected) {
    if (!token) {
      url.pathname = "/login";
      return NextResponse.redirect(url);
    }

    try {
      await verifyToken(token);
      return NextResponse.next();
    } catch (e) {
      url.pathname = "/login";
      return NextResponse.redirect(url);
    }
  }

  return NextResponse.next();
}

// Apply middleware only on these routes
export const config = {
  matcher: ["/dashboard/:path*"],
};
