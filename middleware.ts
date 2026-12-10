import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const TAKEN_DOWN = new Set(["/sketchbook", "/temple", "/parts", "/cover-lab"]);

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname === "/" || pathname === "" || TAKEN_DOWN.has(pathname)) {
    const url = request.nextUrl.clone();
    url.pathname = "/task";
    return NextResponse.rewrite(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/", "/sketchbook", "/temple", "/parts", "/cover-lab"],
};
