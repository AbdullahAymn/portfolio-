import { NextRequest, NextResponse } from "next/server";
import { SITE_URL } from "@/data/profile";
import { renderTerminalPage } from "@/lib/terminal-renderer";

export const dynamic = "force-dynamic";

function resolveOrigin(req: NextRequest): string {
  const forwardedHost = req.headers.get("x-forwarded-host");
  const host = forwardedHost || req.headers.get("host");
  if (!host) return SITE_URL;

  const forwardedProto = req.headers.get("x-forwarded-proto");
  const proto =
    forwardedProto ||
    (host.startsWith("localhost") || host.startsWith("127.0.0.1")
      ? "http"
      : "https");

  return `${proto}://${host}`;
}

export function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const targetPath =
    req.headers.get("x-terminal-path") || searchParams.get("path") || "/";
  const plainHeader = req.headers.get("x-terminal-plain");
  const plainParam = (
    plainHeader ||
    searchParams.get("plain") ||
    searchParams.get("no-color") ||
    ""
  ).toLowerCase();
  const plain = plainParam === "1" || plainParam === "true";

  const { body, status } = renderTerminalPage(targetPath, {
    origin: resolveOrigin(req),
    plain,
  });

  return new NextResponse(`${body}\n`, {
    status,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-store",
      Vary: "User-Agent, Accept",
    },
  });
}
