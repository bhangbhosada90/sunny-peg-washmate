<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules

- Landing page sections live as one component each in `src/components/landing/`, composed in `src/routes/index.jsx`; shared class strings are in `ui.js`. Why: keeps the marketing page modular and easy to extend.
- The hero clothesline is a hand-drawn inline SVG (`Clothesline.jsx`), garments placed along one rope curve by x position. Why: it is the brand's signature visual and must stay crisp at every size.
- No backend, sign-in or dashboard routes until the user asks for them. Why: the user scoped this stage to the public landing page only.
- Dark and light surfaces are token scopes in `src/styles.css`: wrap a charcoal area in `.on-dark` and light content nested inside it in `.on-light`; components keep using semantic classes. Why: one set of components works on both surfaces without per-component colour overrides.
- The codebase is plain JavaScript (`.js`/`.jsx`) on Vite with TanStack Start: never add `.ts`/`.tsx` files, type annotations or the `typescript` package; `jsconfig.json` holds the `@/*` alias and the route tree is generated as `src/routeTree.gen.js`. Why: the user asked for JavaScript only, no TypeScript.
