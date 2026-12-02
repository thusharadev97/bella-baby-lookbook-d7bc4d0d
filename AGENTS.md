<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Keep AdSense placement markup in shared ad components; initialize only visible, nonzero-width slots to avoid hidden desktop placements failing on mobile.
- Load the AdSense script once into the document head after hydration; Google auto ads otherwise mutate server-rendered markup before React attaches.
- Record new database changes in the managed Drizzle migration journal; it tracks applied changes without replaying legacy migrations.
