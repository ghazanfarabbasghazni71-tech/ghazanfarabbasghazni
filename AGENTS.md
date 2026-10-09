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

## Portfolio architecture
- Manage the site theme with semantic CSS tokens and a pre-paint browser preference bootstrap; keep the switch in the shared header so it works across all pages without a server dependency.
- Keep portfolio content data in src/lib/portfolio.ts and shared presentation in src/components/portfolio so factual content and page design stay separate.
- Give every major content section a dedicated TanStack route and unique leaf head metadata so pages remain shareable and indexable.
- Use supplied portrait, book cover, and locally hosted Urdu font through Lovable Assets pointers so user media stays unchanged and typography does not depend on an external font service.
- Keep unavailable literary texts explicitly unavailable; expose reading tools on the supplied essay title and description without inventing works.
- Keep contact limited to supplied public links until a real delivery address is provided; do not simulate message delivery.
