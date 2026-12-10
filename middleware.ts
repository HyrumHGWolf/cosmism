import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

function isHyrumInfoHost(host: string) {
  const name = host.split(":")[0]?.toLowerCase() ?? "";
  return name === "hyrum.info" || name === "www.hyrum.info";
}

export function middleware(request: NextRequest) {
  if (!isHyrumInfoHost(request.headers.get("host") ?? "")) {
    return NextResponse.next();
  }

  const { pathname } = request.nextUrl;
  if (pathname === "/" || pathname === "") {
    const url = request.nextUrl.clone();
    url.pathname = "/task";
    return NextResponse.rewrite(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/"],
};
