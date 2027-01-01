# Scoped Sanity UI CSS (POC)

Demonstrates embedding Sanity UI under a **scoped wrapper** without importing global `@sanity/ui/styles.css` in the host.

## What to look for

- **Above** `#sanity-embed`: Comic Sans, purple background, lime “Host button” (from `src/host.css`).
- **Inside** `#sanity-embed`: normal Sanity UI typography, Card, and Button.

## Commands

From the monorepo root:

```sh
pnpm --filter @sanity/ui build
pnpm --filter scoped-css-poc build:css
pnpm --filter scoped-css-poc dev
```

`predev` / `prebuild` run `build:css` automatically.

## How CSS is produced

```sh
pnpm run build:css
# runs: sanity-ui css build  (scope/out from sanity-ui.json)
```

One-off from any v5 project (same style as `npx @sanity/ui@alpha doctor`):

```sh
npx @sanity/ui@alpha css build
```

That reads `@sanity/ui`’s prebuilt `dist/styles.css`, runs the scope PostCSS pass, and writes `src/sanity-ui.built.css` (gitignored).

Config mirror: [`sanity-ui.json`](./sanity-ui.json) (`css.scope`, `css.out`).

## Limitations (POC)

- Wrap scoped UI in `<PortalProvider>` (inside `#sanity-embed`) so `portal={true}` on Tooltip/Popover/Menu targets `data-sui-portal` instead of `document.body`.
- Re-run `build:css` after every `@sanity/ui` upgrade (class hashes are versioned).
