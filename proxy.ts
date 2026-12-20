import { NextResponse, type NextRequest } from "next/server";
import { OTHER_ROUTES, PAGES, UNLISTED } from "@/lib/routes";

const KNOWN = new Set([...PAGES.map((p) => p.path), ...UNLISTED, ...OTHER_ROUTES]);

/**
 * Any page URL that is not in this site answers "410 Gone" with noindex.
 * A 410 tells Google the page was removed on purpose, so it drops it from
 * results faster than a plain 404.
 */
export function proxy(request: NextRequest) {
  const path = request.nextUrl.pathname.replace(/\/+$/, "") || "/";
  if (KNOWN.has(path)) return NextResponse.next();

  return new NextResponse(
    `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="robots" content="noindex"><title>Page removed | Providiustech</title><meta name="viewport" content="width=device-width, initial-scale=1"></head><body style="font-family:system-ui,sans-serif;display:grid;place-items:center;min-height:100vh;margin:0;text-align:center;color:#1e293b"><div><h1 style="font-size:28px">This page no longer exists</h1><p><a href="/" style="color:#0b5fd0">Go to the Providiustech home page</a></p></div></body></html>`,
    {
      status: 410,
      headers: { "content-type": "text/html; charset=utf-8", "x-robots-tag": "noindex" },
    },
  );
}

export const config = {
  // Skip API routes, Next.js internals and any file with an extension (images, robots.txt, sitemap.xml, llms.txt).
  matcher: ["/((?!api/|_next/|.*\\.[^/]+$).*)"],
};
