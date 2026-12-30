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

- Update metadata returns a release-pinned download redirect through the public latest endpoint; count download requests, not update checks, using an atomic SQL increment so existing launchers need no changes and concurrent requests do not lose counts.
- Keep `/api/public/mac-download` as the stable Mac ARM64 download route; update its asset import for new releases and use an uncached temporary redirect so existing links receive the new file.
