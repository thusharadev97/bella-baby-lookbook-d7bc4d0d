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
  const productionHost = url.hostname === "bellanbaby.shop" || url.hostname === "www.bellanbaby.shop";
  const wrongOrigin = productionHost && url.origin !== SITE_ORIGIN;
  if (target === url.pathname && !wrongOrigin) return null;
  return `${productionHost ? SITE_ORIGIN : url.origin}${target}${url.search}`;
}