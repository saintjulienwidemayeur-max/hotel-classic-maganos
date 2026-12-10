import { NextResponse, type NextRequest } from "next/server";
import { updateSession } from "@/lib/supabase/middleware";
import { OPERATIONS_HALTED } from "@/lib/constants";

/**
 * Plain "500 | Internal Server Error" page, built and returned directly by the
 * middleware itself (no rewrite/redirect to another route): it works the same
 * on every host, and does not depend on any other part of the app rendering.
 */
const HALT_HTML = `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"/><meta name="viewport" content="width=device-width, initial-scale=1"/><title>500: Internal Server Error</title><style>
html,body{height:100%}
body{margin:0;display:flex;align-items:center;justify-content:center;background:#fff;color:#000;font-family:system-ui,"Segoe UI",Roboto,Helvetica,Arial,sans-serif}
h1{display:inline-block;margin:0 20px 0 0;padding:0 23px 0 0;font-size:24px;font-weight:500;vertical-align:top;line-height:49px;border-right:1px solid rgba(0,0,0,.3)}
h2{font-size:14px;font-weight:400;line-height:49px;margin:0}
@media (prefers-color-scheme:dark){body{background:#000;color:#fff}h1{border-right-color:rgba(255,255,255,.3)}}
</style></head><body><div><h1>500</h1><div style="display:inline-block"><h2>Internal Server Error.</h2></div></div></body></html>`;

function haltResponse() {
  return new NextResponse(HALT_HTML, {
    status: 500,
    headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store" },
  });
}

export async function middleware(request: NextRequest) {
  // Kill switch, checked before anything else (including Supabase): see
  // src/lib/constants.ts to turn it off again.
  if (OPERATIONS_HALTED) {
    return haltResponse();
  }
  return updateSession(request);
}

export const config = {
  // Run on everything except static assets and image files.
  matcher: ["/((?!_next/static|_next/image|favicon.ico|sw.js|manifest.webmanifest|offline.html|icons/|api/health|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico)$).*)"],
};
