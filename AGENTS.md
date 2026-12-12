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

- Keep the store contact settings in one configuration module and never infer contact details from catalog publisher details; the store and supplier are separate entities.
- Store the original PDF and extracted product photos as Lovable asset pointers so they remain available after deployment.
- Keep the product selection in a browser-safe data module and namespace browser favorites and cart by store identity to avoid retaining the previous store’s items.
