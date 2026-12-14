# DTCG token files

These files hold the values of the Sanity UI 5 tokens. The token docs in `tokens/` do not repeat the values. Each token entry points here through its `source`, for example `./dtcg/json/space.tokens.json#space-1`.

## Where they come from

The files are a copy of `dist/json` and `dist/css` from [sanity-labs/design-tokens](https://github.com/sanity-labs/design-tokens/tree/main/dist/json).

| Field   | Value                            |
| ------- | -------------------------------- |
| Package | `@sanity-labs/design-tokens`     |
| Version | `0.0.2-alpha.12`                 |
| Commit  | Not recorded in the npm package  |
| Copied  | 2026-11-23, from the npm package |

This is the highest version published on npm, and the version `packages/ui/package.json` pins. Keep the copy on the version Sanity UI pins.

`shadow.tokens.json` and `shadow.css` are not in `0.0.2-alpha.12`. They are still the copies from `0.0.2-alpha.6`, and they are kept because the shadow docs depend on them.

## The semantic file

Two files do not come from the design-tokens repo. `json/semantic.tokens.json` and `css/semantic.css` hold the semantic layer: `--sui-background-low`, `--sui-separator-low` and the rest. Sanity UI 5 defines that layer in its CSS. The `build-semantic.mjs` script makes both files from that CSS.

Each light value points at a palette token. The dark value and the tone value sit in `$extensions`. The semantic files were last patched by hand, not by the script. The script is not in this repo, so the `active-*`, `focus-outline` and `inert-*` values were copied from `packages/ui/src/css/tokens/semantic.css` at 5.0.0-alpha.27. Those tokens are now gray, not blue. Rerun the script when Sanity UI changes version, and check that its output matches these values:

```sh
node tokens/dtcg/build-semantic.mjs <path to sanity-io/ui/packages/ui>
```

## How agents read them

Read these files directly. Each token's name and value is in the JSON. Its CSS custom property is in the matching file under `css/`, so use that name instead of guessing it.

## How to update

1. Check which version of `@sanity-labs/design-tokens` Sanity UI pins.
2. Copy that version's `dist/json` into `json/` and its `dist/css` into `css/`.
3. Update the table above.
4. Check the values against the JSON files, and check the CSS custom property names against the CSS files.

Do not edit these files by hand. The design-tokens repo generates them.
