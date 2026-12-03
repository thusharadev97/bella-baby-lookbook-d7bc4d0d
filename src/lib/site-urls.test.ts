import { test } from "node:test";
import assert from "node:assert/strict";
import { canonicalUrl, permanentRedirect, LEGACY_PATHS } from "./site-urls";
import { posts } from "@/data/posts";
import { allArticleSlugs, getArticleBySlug, getSlugForPost } from "@/data/journalArticles";
import { relatedJournalArticles } from "./related-journal";
import { localSitemapPaths } from "./sitemap-entries";
import { ALL_EDITORIALS } from "@/data/editorialsAll";

test("preferred canonicals use the apex HTTPS domain with no query or trailing slash", () => {
  assert.equal(canonicalUrl("/lookbook/?utm_source=google"), "https://bellanbaby.shop/lookbook");
  assert.equal(canonicalUrl("https://www.bellanbaby.shop/journal/a-story/?ref=feed#toc"), "https://bellanbaby.shop/journal/a-story");
  assert.equal(canonicalUrl("/?ref=feed"), "https://bellanbaby.shop/");
});

test("known legacy URLs redirect directly to their active page", () => {
  assert.equal(permanentRedirect("https://www.bellanbaby.shop/privacy-policy/"), "https://www.bellanbaby.shop/privacy");
  assert.equal(permanentRedirect("https://bellanbaby.shop/journal"), "https://bellanbaby.shop/lookbook");
  for (const [alias, target] of Object.entries(LEGACY_PATHS)) {
    assert.equal(permanentRedirect(`https://bellanbaby.shop${alias}`), `https://bellanbaby.shop${target}`);
    assert.equal(LEGACY_PATHS[target], undefined);
  }
});

test("clean active URLs do not redirect and preview retains its origin", () => {
  assert.equal(permanentRedirect("https://bellanbaby.shop/lookbook"), null);
  assert.equal(permanentRedirect("http://localhost:8080/lookbook/"), "http://localhost:8080/lookbook");
  assert.equal(permanentRedirect("https://www.bellanbaby.shop/trends"), null);
});

test("URL cleanup preserves functional search params and never redirects assets or APIs", () => {
  assert.equal(permanentRedirect("http://localhost:8080/auth/?redirect=%2Fcontributor%2Fdashboard"), "http://localhost:8080/auth?redirect=%2Fcontributor%2Fdashboard");
  assert.equal(permanentRedirect("https://bellanbaby.shop/ads.txt"), null);
  assert.equal(permanentRedirect("https://bellanbaby.shop/api/public/callback/"), null);
  assert.equal(permanentRedirect("https://bellanbaby.shop/journal/nonexistent-story"), null);
});

test("each journal article recommends four other resolvable articles", () => {
  for (const post of posts) {
    const related = relatedJournalArticles(post);
    assert.equal(related.length, 4);
    assert.equal(new Set(related.map((entry) => entry.slug)).size, 4);
    for (const entry of related) {
      assert.notEqual(entry.post.id, post.id);
      assert.ok(getArticleBySlug(entry.slug));
    }
    assert.ok(getSlugForPost(post.id));
  }
});

test("sitemap includes all journal records and hubs without legacy paths", () => {
  const paths = localSitemapPaths();
  assert.ok(paths.includes("/magazine"));
  assert.ok(paths.includes("/blog"));
  assert.ok(paths.includes("/lookbook"));
  for (const slug of allArticleSlugs()) assert.ok(paths.includes(`/journal/${slug}`));
  assert.equal(paths.length, new Set(paths).size);
  for (const path of paths) assert.equal(LEGACY_PATHS[path], undefined);
  for (const editorial of ALL_EDITORIALS) {
    for (const link of editorial.internalLinks) assert.equal(LEGACY_PATHS[link.futureSlug], undefined);
  }
});