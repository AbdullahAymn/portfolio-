import { NextRequest, NextResponse } from "next/server";

const TERMINAL_UA_REGEX =
  /\b(curl|wget|httpie|xh|libcurl|powershell|windowspowershell)\b/i;

const STATIC_EXT_REGEX =
  /\.(png|jpe?g|webp|gif|svg|ico|pdf|css|js|mjs|map|woff2?|ttf|eot|xml|txt|json)$/i;

export function proxy(request: NextRequest) {
  if (request.method !== "GET") {
    return NextResponse.next();
  }

  const { pathname, searchParams } = request.nextUrl;

  if (
    pathname.startsWith("/api/") ||
    pathname.startsWith("/_next/") ||
    pathname.startsWith("/projects/") ||
    STATIC_EXT_REGEX.test(pathname)
  ) {
    return NextResponse.next();
  }

  const userAgent = request.headers.get("user-agent") || "";
  const accept = (request.headers.get("accept") || "").toLowerCase();
  const forceCli = searchParams.get("cli") === "1";

  const isTerminalUa =
    TERMINAL_UA_REGEX.test(userAgent) && !accept.includes("text/html");

  if (!isTerminalUa && !forceCli) {
    return NextResponse.next();
  }

  const rewriteUrl = request.nextUrl.clone();
  rewriteUrl.pathname = "/api/terminal";
  rewriteUrl.search = "";
  rewriteUrl.searchParams.set("path", pathname);

  const plain =
    searchParams.get("plain") || searchParams.get("no-color") || "";
  const isPlain = plain === "1" || plain.toLowerCase() === "true";
  if (isPlain) {
    rewriteUrl.searchParams.set("plain", "1");
  }

  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-terminal-path", pathname);
  requestHeaders.set("x-terminal-plain", isPlain ? "1" : "0");

  return NextResponse.rewrite(rewriteUrl, {
    request: { headers: requestHeaders },
  });
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|api|projects|favicon\\.ico|icon\\.svg|opengraph-image|robots\\.txt|sitemap\\.xml).*)",
  ],
};
