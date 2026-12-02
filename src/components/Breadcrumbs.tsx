import { Link } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";
import { canonicalUrl } from "@/lib/site-urls";

export type Crumb = { label: string; to?: "/" | "/blog" | "/magazine" | "/trends" | "/lookbook" };

/** Visible breadcrumb trail + matching BreadcrumbList JSON-LD. */
export function Breadcrumbs({ items }: { items: Crumb[] }) {
  const ld = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.label,
      ...(c.to ? { item: canonicalUrl(c.to) } : {}),
    })),
  };
  return (
    <nav aria-label="Breadcrumb" className="mb-8">
      <ol className="flex flex-wrap items-center gap-1.5 text-[11px] uppercase tracking-[0.22em] text-[var(--color-taupe)]">
        {items.map((c, i) => (
          <li key={i} className="inline-flex items-center gap-1.5">
            {c.to ? (
              <Link to={c.to} className="transition-colors hover:text-[var(--color-ink)]">
                {c.label}
              </Link>
            ) : (
              <span aria-current="page" className="line-clamp-1 text-[var(--color-ink)]/70">
                {c.label}
              </span>
            )}
            {i < items.length - 1 && <ChevronRight className="h-3 w-3" aria-hidden />}
          </li>
        ))}
      </ol>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    </nav>
  );
}
