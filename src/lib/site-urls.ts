export const SITE_ORIGIN = "https://bellanbaby.shop";

// Only known aliases are redirected; unknown stories must remain genuine 404s.
export const LEGACY_PATHS: Readonly<Record<string, string>> = {
  "/home": "/",
  "/journal": "/lookbook",
  "/privacy-policy": "/privacy",
  "/terms-of-service": "/terms",
  "/about-us": "/about",
  "/contact-us": "/contact",
  "/contribute": "/write-for-us",
  "/admin": "/admin/editorial",
};

export function cleanPath(value: string): string {
  const path = new URL(value, SITE_ORIGIN).pathname;
  return path.replace(/\/+$/, "") || "/";
}

export function canonicalUrl(value: string): string {
  return `${SITE_ORIGIN}${cleanPath(value)}`;
}

export function permanentRedirect(requestUrl: string): string | null {
  const url = new URL(requestUrl);
  // Do not interfere with assets, server functions, or non-page endpoints.
  if (url.pathname.startsWith("/api/") || /\/[^/]*\.[^/]+$/.test(url.pathname)) return null;
  const path = cleanPath(url.pathname);
  const target = LEGACY_PATHS[path] ?? path;
  // Hosting owns the preferred-domain redirect. Sending www back to the apex
  // here would loop while Vercel still sends the apex to www.
  if (target === url.pathname) return null;
  return `${url.origin}${target}${url.search}`;
}