---
'@sanity/ui': patch
---

Rename component CSS custom properties to follow the `--sui-{component}[-{part}]-{role}` pattern. Components no longer set generic properties such as `--sui-background-color`, `--sui-foreground-color`, `--sui-border-color` or `--sui-color`.

| Component                                | Old                                                                      | New                                                                                         |
| ---------------------------------------- | ------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------- |
| Button                                   | `--sui-background-color`, `--sui-foreground-color`, `--sui-border-color` | `--sui-button-background`, `--sui-button-color`, `--sui-button-border-color`                |
| Tabs (tab)                               | `--sui-background-color`, `--sui-foreground-color`                       | `--sui-tab-background`, `--sui-tab-color`                                                   |
| Checkbox, Radio, Switch                  | `--sui-background-color`, `--sui-border-color`                           | `--sui-{component}-background`, `--sui-{component}-border-color`                            |
| Switch                                   | `--sui-width`, `--sui-height`                                            | `--sui-switch-width`, `--sui-switch-height`                                                 |
| Select, TextInput, TextArea, SearchInput | `--sui-background-color`, `--sui-border-color`, `--sui-color`            | `--sui-{component}-background`, `--sui-{component}-border-color`, `--sui-{component}-color` |
| Select icon                              | `--sui-background-color`                                                 | `--sui-select-icon-background`                                                              |
| SearchInput icon and clear button        | `--sui-background-color`                                                 | `--sui-search-input-icon-background`                                                        |
| ListItemButton, MenuButton               | `--sui-background-color`                                                 | `--sui-list-background`                                                                     |
| Toast                                    | `--sui-background-color`, `--sui-progress-color`                         | `--sui-toast-background`, `--sui-toast-progress-color`                                      |

`{component}` is the kebab-case component name, e.g. `text-input`.
