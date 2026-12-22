# Port v3 code

Install v5 with `@sanity/ui@alpha`. The bare name installs UI 4.

Each component's doc has its own migration guide, under `$extensions` → `com.sanity.ui` → `migrationGuide`. It lists the codemod, the changed props, and what the codemod can't do.

## What changed

| v3                                 | v5                                 |
| ---------------------------------- | ---------------------------------- |
| `styled-components`                | One static stylesheet              |
| `ThemeProvider` and a theme object | CSS custom properties, no provider |
| Theme scheme for dark mode         | CSS `light-dark()`                 |
| `styled(Component)`                | Not supported. Use the props       |

## Steps

1. Set up v5. Remove `ThemeProvider` and `studioTheme`.
2. Port one screen at a time. Test for issues, then move on to the next.
3. Run the codemod for each component on that screen, starting with layout and text.
4. Port Dialog, Popover, and Tooltip by hand. Their migration guides say how.
5. Resolve every `UI-POC-CODEMOD TODO` comment.
6. Run `tsc --noEmit` and the tests.

## Run a codemod

Commit first. Then:

```sh
pnpx @sanity/ui-codemod latest:<component> --paths "src/**/*.tsx" --dry
```

- `<component>` is lowercase and hyphenated, such as `text-input`. `--help` lists them all.
- Run `--dry`, then `--print`, then for real.
- Use `--fromPackage` and `--toPackage` if you import v3 under an alias.
- Run your formatter after.

Codemods rename imports and props. They don't port themes or `styled()` wrappers.

## Renamed or replaced

| v3                                    | v5                                               |
| ------------------------------------- | ------------------------------------------------ |
| Stack                                 | `VStack`                                         |
| Inline                                | `HStack`                                         |
| Label                                 | `Eyebrow`, or `Text as="label"` for a form label |
| Tab, TabList, TabPanel                | `Tabs.Tab`, `Tabs.List`, `Tabs.Panel`            |
| `TooltipDelayGroupProvider`           | `TooltipGroup`                                   |
| An icon rendered directly             | `Icon` with `icon={SomeIcon}`                    |
| `MenuButton`, `MenuItem`, `MenuGroup` | `Menu` and its parts. No codemod                 |
| `ToastProvider`                       | `Toaster`. The `toast` codemod renames it        |

Not in v5: Autocomplete, Skeleton, Breadcrumbs, Tree, VirtualList.
