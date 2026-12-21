---
'@sanity/ui': patch
---

wrap `@starting-style` rules in `@supports (display: block)` to avoid a Chrome 117-121 reload crash on cached stylesheets
