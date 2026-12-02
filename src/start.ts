import { createStart, createMiddleware } from "@tanstack/react-start";

import { renderErrorPage } from "./lib/error-page";
import { attachSupabaseAuth } from "@/integrations/supabase/auth-attacher";
import { permanentRedirect } from "@/lib/site-urls";

const canonicalRedirectMiddleware = createMiddleware().server(async ({ request, next }) => {
  if (request.method === "GET" || request.method === "HEAD") {
    const location = permanentRedirect(request.url);
    if (location) return new Response(null, { status: 301, headers: { Location: location } });
  }
  return next();
});

const errorMiddleware = createMiddleware().server(async ({ next }) => {
  try {
    return await next();
  } catch (error) {
    if (error != null && typeof error === "object" && "statusCode" in error) {
      throw error;
    }
    console.error(error);
    return new Response(renderErrorPage(), {
      status: 500,
      headers: { "content-type": "text/html; charset=utf-8" },
    });
  }
});

export const startInstance = createStart(() => ({
  functionMiddleware: [attachSupabaseAuth],
  requestMiddleware: [errorMiddleware, canonicalRedirectMiddleware],
}));
