import { allArticleSlugs } from "@/data/journalArticles";
import { ALL_EDITORIALS } from "@/data/editorialsAll";
import { MAGAZINE_CATEGORIES } from "@/data/magazine";
import { REGIONS } from "@/data/regions";
import { sanityClient } from "@/integrations/sanity/client";
import { canonicalUrl } from "./site-urls";

export function localSitemapPaths(): string[] {
  return Array.from(new Set([
    "/", "/magazine", "/blog", "/trends", "/lookbook", "/about", "/contact",
    "/privacy", "/terms", "/disclaimer", "/write-for-us", "/editorial/wide-leg-trousers-2026",
    ...MAGAZINE_CATEGORIES.map((category) => `/magazine/${category.slug}`),
    ...REGIONS.map((region) => `/trends/${region.code}`),
    ...allArticleSlugs().map((slug) => `/journal/${slug}`),
    ...ALL_EDITORIALS.map((article) => `/editorial/${article.slug}`),
  ]));
}

// Paginate published public content. A source failure must fail the sitemap,
// rather than silently telling crawlers that only part of the archive exists.
export async function sitemapUrls(): Promise<string[]> {
  const paths = localSitemapPaths();
  const pageSize = 100;
  for (let offset = 0; ; offset += pageSize) {
    const slugs = await sanityClient.fetch<string[]>(
      `*[_type in ["post", "blogPost", "article", "editorial", "journal"] && defined(slug.current) && slug.current != ""] | order(slug.current asc) [$start...$end].slug.current`,
      { start: offset, end: offset + pageSize },
    );
    paths.push(...slugs.map((slug) => `/blog/${encodeURIComponent(slug)}`));
    if (slugs.length < pageSize) break;
  }
  return Array.from(new Set(paths.map(canonicalUrl)));
}