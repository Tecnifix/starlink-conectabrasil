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

- Transfer activation results from `/activate` to `/aplicativo` through tab-scoped session storage, because customer details are temporary and must not appear in URLs.
- Derive chip-specific dashboard presentation from the activated customer's stored plan name through the activation-session helper, so delivery status remains consistent without extra customer lookups.
- Store checkout submissions in Lovable Cloud with RLS; authorize staff through the separate `user_roles` table and `has_role` function.
- Checkout success and activation codes must only appear after persistence succeeds, because activation looks up the saved submission.
- Keep production browser configuration aligned with the connected Lovable Cloud instance to prevent checkout and activation from targeting a retired backend.
