import { NextResponse, type NextRequest } from "next/server";

/**
 * Nonce-based Content-Security-Policy.
 *
 * Only scripts carrying this request's nonce may run. Next.js reads the nonce from the
 * request's CSP header and stamps it on its own scripts, so the app works normally, while
 * inline scripts injected after the response leaves the app (e.g. the hosting provider's
 * "Powered by Netlify" badge) have no nonce and are blocked by the browser.
 */
export function middleware(request: NextRequest) {
  const nonce = btoa(crypto.randomUUID());
  const dev = process.env.NODE_ENV === "development";
  const csp = [
    `script-src 'self' 'nonce-${nonce}' 'strict-dynamic'${dev ? " 'unsafe-eval'" : ""}`,
    "object-src 'none'",
    "base-uri 'self'",
    "frame-ancestors 'self'",
  ].join("; ");

  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-nonce", nonce);
  requestHeaders.set("Content-Security-Policy", csp);

  const response = NextResponse.next({ request: { headers: requestHeaders } });
  response.headers.set("Content-Security-Policy", csp);
  return response;
}

export const config = {
  matcher: [
    {
      // Pages only: skip API routes, static assets, images and metadata files.
      source: "/((?!api|_next/static|_next/image|brand|favicon.ico|robots.txt|sitemap.xml|.*\\.(?:png|jpg|jpeg|webp|svg|ico|txt|xml)$).*)",
      missing: [
        { type: "header", key: "next-router-prefetch" },
        { type: "header", key: "purpose", value: "prefetch" },
      ],
    },
  ],
};
