# Common issues

Run `npx @sanity/ui@alpha doctor` and `npx tsc --noEmit` first. They catch most problems. These are the rest.

## Build errors

| Symptom                           | Fix                                                   |
| --------------------------------- | ----------------------------------------------------- |
| Dev server fails to start         | Write the stylesheet path as `@sanity/ui/styles.css`  |
| `TS17004` on every component      | Set `"jsx": "react-jsx"` in `tsconfig.json`           |
| `TS5023: Unknown compiler option` | Remove the invented option                            |
| `TS7016` for `react`              | Install `@types/react` and `@types/react-dom`         |
| `ERESOLVE` on install             | Add React 19.2 overrides, or use `--legacy-peer-deps` |

Don't edit `tsconfig.json` to fix a build error, unless `doctor` asks for an option. Fix the source.

## Import errors

| Error or symptom                                        | Fix                                                                                                                 |
| ------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| `has no exported member`, such as `ListItem`            | Import the parent and use dot access: `List.Item`                                                                   |
| `has no exported member` for a documented name          | Check what your copy exports. See `SKILL.md`. Update Sanity UI to see if it's been added, or build custom component |
| `has no exported member` for a v3 name, such as `Stack` | Use the v5 name. See `migrating-from-v3.md`                                                                         |
| `Toast` isn't exported                                  | Render `Toaster` once near the root, and push toasts with `useToast()`                                              |
| A name is missing right after an upgrade                | Restart the dev server. Getting started lists the caches to clear                                                   |

## Something's wrong but there's no error

These slip past `tsc`.

| Cause                                                                            | What you see                                               | Fix                                                |
| -------------------------------------------------------------------------------- | ---------------------------------------------------------- | -------------------------------------------------- |
| No stylesheet import                                                             | Unstyled HTML                                              | Import `@sanity/ui/styles.css`                     |
| No polyfills import                                                              | Tooltips never show. Safari dialogs ignore backdrop clicks | Import `@sanity/ui/polyfills` above the stylesheet |
| Icon imported from `@sanity/icons`                                               | Works in `tsc`, fails in the browser                       | Import from `@sanity/icons/<Name>`                 |
| Props spread from `Record<string, unknown>`                                      | A wrong prop does nothing                                  | Pass props one by one                              |
| A CSS variable that doesn't exist, such as `--tone-surface` or `--card-bg-color` | The style does nothing                                     | Use a token from `docs/tokens/semantic.dsds.yaml`  |
| A bare `tsc`                                                                     | `.js` files appear and Vite loads them                     | Delete them. Use `tsc --noEmit`                    |
| A `style` or `className` override                                                | The component looks off                                    | Remove it. Use the component's props               |
