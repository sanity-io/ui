---
'@sanity/ui': patch
'@sanity/ui-codemod': patch
---

Update `@sanity/design-tokens` to 0.1.0, which adds prefixes to ambiguously named tokens. The codemod now writes the new token names.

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
