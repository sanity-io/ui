---
'@sanity/ui': patch
---

Using an export that moved out of `@sanity/ui` in v4 (`Tooltip`, `Popover`, `useToast`, the `Menu*` components, `Autocomplete`, `Breadcrumbs`, `Code` and their types) or one that v4 removed (`useClickOutside`, `useElementRect`, `useForwardedRef`, `useArrayProp`, `ConditionalWrapper`) now fails type checking with an error that names it and the entry point or replacement to use. Before, the errors didn't say where it went, and passing one as a value or a callback didn't fail at all. The moved components and hooks are also exported from the root entry as stand-ins that throw the same message when rendered or called, so untyped code that still imports them from `@sanity/ui` builds and then fails with that message, instead of failing the build with a missing export.
