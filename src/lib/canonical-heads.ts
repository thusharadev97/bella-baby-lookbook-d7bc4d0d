import type { AnyRoute } from "@tanstack/react-router";
import { canonicalUrl, LEGACY_PATHS } from "./site-urls";

/** Decorate initialized leaf heads, preserving their content-specific metadata. */
export function applyCanonicalHeads(route: AnyRoute): void {
  if (route.children?.length) {
    route.children.forEach(applyCanonicalHeads);
    return;
  }
  if (route.id === "__root__" || route.fullPath === "/sitemap.xml" || LEGACY_PATHS[route.fullPath]) return;
  const originalHead = route.options.head;
  route.update({
    head: async (context) => {
      const head = await originalHead?.(context);
      const path = route.fullPath.replace(/\$([^/]+)/g, (_match: string, key: string) => {
        const value: unknown = context.params[key];
        return typeof value === "string" ? encodeURIComponent(value) : "";
      });
      const url = canonicalUrl(path);
      const meta = (head?.meta ?? []).filter((entry) => !entry || !("property" in entry) || entry.property !== "og:url");
      if (!meta.some((entry) => entry && "property" in entry && entry.property === "og:type")) {
        meta.push({ property: "og:type", content: "website" });
      }
      if (!meta.some((entry) => entry && "name" in entry && entry.name === "twitter:card")) {
        meta.push({ name: "twitter:card", content: "summary_large_image" });
      }
      return {
        ...head,
        meta: [...meta, { property: "og:url", content: url }],
        links: [...(head?.links ?? []).filter((link) => link?.rel !== "canonical"), { rel: "canonical", href: url }],
      };
    },
  });
}