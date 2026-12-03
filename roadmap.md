# Bella & Baby — Roadmap

## Done
- Magazine hub (`/magazine`) + category sections (`/magazine/$category`)
- Contributor workflow: `/write-for-us`, `/auth`, `/contributor` (submission studio)
- Editorial admin queue (`/admin`) with approve / revise / pass + notes
- Sanity blog: `/blog` index + `/blog/$slug` article view (Portable Text, TOC, author card, FAQ, JSON-LD)
- Header nav: Magazine + Blog in desktop and mobile lists
- Final AdSense setup: removed placeholder IDs, mounted desktop sidebar placements, and verified automatic build and browser layouts.
- Indexing code: normalized leaf canonicals, single-hop legacy redirects, clean internal links, complete public sitemap, and four related journal stories; all 76 public URLs and six regression tests passed.
- Automatic build and TypeScript checks pass across the current project.

## Open
- Indexing deployment: Vercel currently redirects the requested apex domain to www; make the apex domain primary and redirect www to the apex to match canonicals. App redirects preserve the request origin to prevent loops.
- Confirm GitHub main received the indexing commits — external GitHub sync receipt is not exposed by the sandbox remote.
- Confirm GitHub main received the AdSense commit — blocked on Git sync status, which is only available in Project settings → Git.
- 15 long-form (1,800+ word) articles across the four magazine pillars
- Admin submission notification email (pending email domain verification for bellanbaby.shop)
