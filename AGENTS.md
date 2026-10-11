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

## Portfolio structure
- Keep each portfolio section in a named component under `src/components/portfolio`; the index route only composes sections and owns page metadata, so sections are easy to find and edit.
- Keep editable portfolio details, skills, projects, links, and CV URL in `src/data/portfolio.ts`, so content changes do not require searching page markup.
- Keep shared scroll animation logic in `Reveal.tsx` and guard missing observer entries, so section animations remain reusable and type-safe.
