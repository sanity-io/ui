# @sanity/ui-codemod

## 1.0.0-alpha.21

### Patch Changes

- 88d1e7d: Update `@sanity/design-tokens` to 0.1.0, which adds prefixes to ambiguously named tokens. The codemod now writes the new token names.

  | Before                                                          | After                                                                                       |
  | --------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
  | `--sui-sans`, `--sui-mono`                                      | `--sui-font-sans`, `--sui-font-mono`                                                        |
  | `--sui-regular`, `--sui-medium`, `--sui-semibold`, `--sui-bold` | `--sui-weight-regular`, `--sui-weight-medium`, `--sui-weight-semibold`, `--sui-weight-bold` |
  | `--sui-body-{0-4}`                                              | `--sui-text-body-{0-4}`                                                                     |
  | `--sui-code-{0-4}`                                              | `--sui-text-code-{0-4}`                                                                     |
  | `--sui-eyebrow-{0-5}`                                           | `--sui-text-eyebrow-{0-5}`                                                                  |
  | `--sui-heading-{0-5}`                                           | `--sui-text-heading-{0-5}`                                                                  |

  `--sui-text-code-2`, `--sui-text-code-3` and `--sui-text-code-4` also change font size: 16px to 15px, 19px to 18px, and 22px to 21px.

  The token docs now use the new token names as entry IDs and link to the 0.1.0 JSON files.

## 1.0.0-alpha.20

### Patch Changes

- 3662a57: feat: add codemod for toast

## 1.0.0-alpha.19

### Patch Changes

- eb869c2: use prefixed tokens in transforms

## 1.0.0-alpha.18

### Patch Changes

- 1bb5c91: improvements to card and label codemods, combine tooltip and tooltip delay group provider codemods

## 1.0.0-alpha.17

### Patch Changes

- b01f42b: add weight to label mods and muted and weight to heading mods

## 1.0.0-alpha.16

### Patch Changes

- 410157c: update as and weight transforms in code codemod
- 08e03e1: add spinner codemod

## 1.0.0-alpha.15

### Patch Changes

- d419ab6: add tooltip group codemod
- 5c24ffd: add kbd and hotkeys codemods
- 5e5d285: add tooltip changeset
- f21f5a2: add checkbox, radio, and switch codemods

## 1.0.0-alpha.14

### Patch Changes

- df8f7d8: added avatar, avatar counter, and avatar stack codemods

## 1.0.0-alpha.13

### Patch Changes

- 6b8fdf8: add TextArea codemod

## 1.0.0-alpha.12

### Patch Changes

- 5012098: fix: remove alignItems and justifyGrid transforms from Grid codemod

## 1.0.0-alpha.11

### Patch Changes

- 675fb7e: add TextInput

## 1.0.0-alpha.10

### Patch Changes

- 01ec789: fix codemod adding duplicate imports, not combing imports from same path
- 0e13cbe: add Select component + codemod

## 1.0.0-alpha.9

### Patch Changes

- 0d1bade: add badge codemod

## 1.0.0-alpha.8

### Patch Changes

- 4315960: fixed grid mapped values and added flex-shrink when replacing stack with flex

## 1.0.0-alpha.7

### Patch Changes

- 99592db: add missing codemods to package.json for build

## 1.0.0-alpha.6

### Patch Changes

- c202fb5: update codemods to support cross-file styled component transformations

## 1.0.0-alpha.5

### Patch Changes

- 1a9c219: flex codemod cross-file styled component support

## 1.0.0-alpha.4

### Patch Changes

- 3444568: fixed bugs transforming shorthand flex attribute

## 1.0.0-alpha.3

### Patch Changes

- ad5ff6c: update codemods to find cross-file styled components
- ad5ff6c: update box codemod to handle responsive display arrays

## 1.0.0-alpha.2

### Patch Changes

- 31c5b9d: fix: swap columnGap and rowGap mods

## 1.0.0-alpha.1

### Major Changes

- Relocate @sanity/ui-codemod v1 alpha to sanity-io/ui (from sanity-labs/ui-poc)

## 0.0.1-alpha.18

### Patch Changes

- dcac985: prevent transforms in unrelated code

## 0.0.1-alpha.17

### Patch Changes

- a518040: update replace element to handle styled components
- 8531e04: apply transforms on aliased imports and styled-components
- 941e471: add label codemod

## 0.0.1-alpha.16

### Patch Changes

- 389d9c6: migrate to @sanity/pkg-utils v10 (consumed via the pnpm catalog)

## 0.0.1-alpha.15

### Patch Changes

- 335e478: - migrate to @sanity/pkg-utils v10 (consumed via the pnpm catalog)

## 0.0.1-alpha.14

### Patch Changes

- 22b360a: improve transforming shorthand attributes

## 0.0.1-alpha.13

### Patch Changes

- 2895097: transform component type import

## 0.0.1-alpha.12

### Patch Changes

- 6c71932: add stack and inline codemods

## 0.0.1-alpha.11

### Patch Changes

- c84e2fb: add code and container codemods

## 0.0.1-alpha.10

### Patch Changes

- 1b8dedb: chore: add typescript dev dependency

---

Versions `0.0.1-alpha.0` through `0.0.1-alpha.18` were published as [`@sanity-labs/ui-poc-codemod`](https://www.npmjs.com/package/@sanity-labs/ui-poc-codemod) from the [`sanity-labs/ui-poc`](https://github.com/sanity-labs/ui-poc/) repository.
