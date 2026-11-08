import { NextResponse, type NextRequest } from "next/server";

import { isRetiredPath } from "@/lib/data/retired";

const GONE_BODY = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Page no longer available | RayneOps</title></head><body style="font-family:system-ui,sans-serif;max-width:560px;margin:72px auto;padding:0 20px;color:#0B1020"><h1 style="font-size:22px">This page is no longer available</h1><p>It has been permanently removed. <a href="/">Go to the RayneOps home page</a>.</p></body></html>`;

// next.config.ts redirects run before this proxy, so only retired paths reach the 410 below.
export function proxy(request: NextRequest) {
  if (!isRetiredPath(request.nextUrl.pathname)) return NextResponse.next();
  return new NextResponse(GONE_BODY, {
    status: 410,
    headers: { "content-type": "text/html; charset=utf-8", "x-robots-tag": "noindex" },
  });
}

export const config = {
  matcher: [
    "/products/:path*",
    "/aeryn/:path*",
    "/insights/:path*",
    "/developer-hub/:path*",
    "/early-access/:path*",
    "/api/early-access/:path*",
    "/api/integrations/raynechat/:path*",
    "/api/cron/early-access/:path*",
    "/api/newsletter/:path*",
  ],
};
