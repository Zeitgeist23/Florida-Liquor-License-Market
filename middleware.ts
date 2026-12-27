import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  if (request.nextUrl.pathname === "/assets/fllm-exchange-board-header-live.png") {
    const url = request.nextUrl.clone();
    url.pathname = "/market-data/exchange-board/hero";
    url.search = "";
    return NextResponse.rewrite(url);
  }

  // Legacy static broker pages can otherwise bypass the inventory checks.
  const path = request.nextUrl.pathname.replace(/^\/es\//i,"/").toLowerCase();
  if (/^\/listings\/(fllm-antezza|fllm-mello|fllm-265072|fllm-desamours|fllm-greene)(?:\/|$)/.test(path)) {
    const destination = new URL("/listings", request.url);
    const response = NextResponse.redirect(destination, 307);
    response.headers.set("Cache-Control","no-store");
    response.headers.set("X-Robots-Tag","noindex");
    return response;
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/assets/fllm-exchange-board-header-live.png", "/listings/:path*", "/es/listings/:path*"],
};
