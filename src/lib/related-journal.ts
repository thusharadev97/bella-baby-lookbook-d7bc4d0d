import { posts, type Post } from "@/data/posts";
import { getArticleBySlug, getSlugForPost } from "@/data/journalArticles";

export function relatedJournalArticles(post: Post): Array<{ post: Post; slug: string }> {
  return posts
    .filter((candidate) => candidate.id !== post.id)
    .map((candidate) => ({ post: candidate, slug: getSlugForPost(candidate.id) }))
    .filter((candidate): candidate is { post: Post; slug: string } =>
      typeof candidate.slug === "string" && Boolean(getArticleBySlug(candidate.slug)),
    )
    .sort((a, b) => {
      const score = (candidate: Post) =>
        (candidate.category === post.category ? 10 : 0) +
        candidate.tags.filter((tag) => post.tags.includes(tag)).length;
      return score(b.post) - score(a.post) || a.post.id - b.post.id;
    })
    .slice(0, 4);
}