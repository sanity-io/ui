---
name: build-with-sanity-ui
description: Build and set up React UI with Sanity UI 5 (`@sanity/ui@alpha`). Use it when the user builds with Sanity UI 5, hits a build error or an unstyled page, or ports v3 code. Not for Sanity Studio schemas or content, or for apps on Sanity UI 3 or 4.
---

# Build with Sanity UI

The rules live in the docs that ship with the package. This skill says how to use them. When a doc and the installed package disagree, trust the package.

## Where to look

All paths are in `node_modules/@sanity/ui/`.

| Path                    | Holds                                                     |
| ----------------------- | --------------------------------------------------------- |
| `llms.txt`              | Where to start                                            |
| `docs/index.dsds.yaml`  | Every doc, by name and path                               |
| `docs/overview/`        | Getting started, the example project, project templates   |
| `docs/components/<id>/` | One doc per component, with coded examples beside it      |
| `docs/patterns/`        | Layouts, forms, navigation, dialogs, messages             |
| `docs/foundations/`     | Color, spacing, type, elevation, content, accessibility   |
| `docs/icons.dsds.yaml`  | Every icon, by purpose, with its import path              |
| `README.md`             | Install steps, including the `init` and `doctor` commands |

In coded examples, `// ✓` marks right and `// ✗` marks wrong.

## Rules of thumb

- **Treat a missing option as a decision.** Sanity UI is opinionated by design. The best way to get the most out of components is to use them as they're intended.
- **Compose, don't recreate.** Use a component before your own markup or a native element.
- **Use the prop, not `style` or `className`.** If there's no prop for it, take the nearest value offered. A missing prop is a decision.
- **Use the web platform first.** Native HTML/CSS capabilities will lead to simpler code, with more performant and accessible outcomes.

The example project's "Before you write code" list and props cheatsheet have more.

For what a screen should look like, use the `design-with-sanity-ui` skill.

## Set up

```sh
npx @sanity/ui@alpha init     # new project
npx @sanity/ui@alpha doctor   # existing project
```

`init` installs the packages, adds the entry imports, and fixes `tsconfig.json`. It shows a plan first, and stops if `@sanity/ui` is already installed. `doctor` checks a setup and names a fix for each problem. Both take `--dry`, `--yes`, and `--cwd <dir>`. `README.md` has the full details.

Install `@sanity/ui@alpha`. A bare `@sanity/ui` installs UI 4.

If you set up by hand, follow `docs/overview/getting-started.dsds.yaml`, and start from the templates in `docs/overview/project-files/`. Put both imports in the file the app loads first, above your own CSS:

```tsx
import '@sanity/ui/polyfills'
import '@sanity/ui/styles.css'
```

Write the paths exactly as shown. For Next.js and Astro, see getting started.

## Build

1. Run `doctor`. Fix what it reports.
2. Find the pattern for the task in `docs/patterns/`, if there is one. Start from it.
3. Pick components. See "Pick components" below.
4. Read each component's doc and its examples. Copy from the examples.
5. Build the structure first: landmarks, headings, reading order.
6. Run `npx tsc --noEmit` after every change.
7. Test the screen. See "Test a screen" below.

## Pick components

Find a component by its job. List every description, then search:

```sh
grep -m1 "^description:" node_modules/@sanity/ui/docs/components/*/*.dsds.yaml
```

Read each candidate's "when to use" guidance. It names the alternatives.

Check `metadata.status` in the component's doc. `stable` is ready to use. `beta` is approaching `stable` but may change. `experimental` is likely to change without notice. `deprecated` means don't use it. The doc names the replacement, such as `HStack` for `Inline`.

### Check what your copy exports

```sh
node -e "console.log(Object.keys(require('@sanity/ui')))"
```

A name not on the list fails the build, even if a doc describes it.

### Not exported yet

- Autocomplete
- Image
- Label. Use `Text as="label"`, or `Eyebrow` for small uppercase text.
- Skeleton

Build a stand-in from what exists, and tell the user.

## Test a screen

Type checks catch wrong props, not wrong behavior. Run these after each screen.

1. **Type-check.** `npx tsc --noEmit`
2. **Use only the keyboard.** Every control takes focus, shows a ring, and works with Enter or Space. Dialogs trap focus and close on Escape.
3. **Narrow to 320px.** Nothing scrolls sideways. If it does, look for a row missing `flexWrap="wrap"`, a text child missing `minWidth="0"`, or a `width` that should be `maxWidth`.
4. **Switch to dark mode.** Nothing disappears. A hard-coded color is the usual cause.
5. **Read the labels.** Each one makes sense on its own. "Delete document," not "Trash."
6. **Run axe.** Fix every critical violation.
7. **Compare with the docs.** Reread each component's doc against your code. For the rest, use the checklist in `docs/foundations/accessibility-guidelines/`.

## When something goes wrong

- Build errors, import errors, and failures that give no error: `references/common-issues.md`
- Porting Sanity UI v4 code: `references/migrating-from-v4.md`
