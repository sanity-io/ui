# @sanity/ui

## 4.4.19

### Patch Changes

- [#3564](https://github.com/sanity-io/ui/pull/3564) [`af04af0`](https://github.com/sanity-io/ui/commit/af04af071efb0fca7c6bb1205801c41ee9d1ff27) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - Update dependencies.

## 4.4.18

### Patch Changes

- [#3553](https://github.com/sanity-io/ui/pull/3553) [`f28f045`](https://github.com/sanity-io/ui/commit/f28f0459597bc42364066228dda7023368472a54) Thanks [@stipsan](https://github.com/stipsan)! - fix(deps): update dependencies motion to ^15.0.4

## 4.4.17

### Patch Changes

- [#3503](https://github.com/sanity-io/ui/pull/3503) [`ad48218`](https://github.com/sanity-io/ui/commit/ad48218a3fad48aec400fb06b4bca2301ae8830c) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency motion to ^15.0.3

- [#3511](https://github.com/sanity-io/ui/pull/3511) [`5fbbb2b`](https://github.com/sanity-io/ui/commit/5fbbb2b4b4f7e1e3cf6f5cc62c3d74c730f6e890) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency @floating-ui/react-dom to ^2.1.10

## 4.4.16

### Patch Changes

- [#3457](https://github.com/sanity-io/ui/pull/3457) [`6dca24b`](https://github.com/sanity-io/ui/commit/6dca24b43dcd593420d44372548a860032d5d162) Thanks [@stipsan](https://github.com/stipsan)! - Using an export that moved out of `@sanity/ui` in v4 (`Tooltip`, `Popover`, `useToast`, the `Menu*` components, `Autocomplete`, `Breadcrumbs`, `Code` and their types) or one that v4 removed (`useClickOutside`, `useElementRect`, `useForwardedRef`, `useArrayProp`, `ConditionalWrapper`) now fails type checking with an error that names it and the entry point or replacement to use. Before, the errors didn't say where it went, and passing one as a value or a callback didn't fail at all. The moved components and hooks are also exported from the root entry as stand-ins that throw the same message when rendered or called, so untyped code that still imports them from `@sanity/ui` builds and then fails with that message, instead of failing the build with a missing export.

## 4.4.15

### Patch Changes

- [#3451](https://github.com/sanity-io/ui/pull/3451) [`40ed311`](https://github.com/sanity-io/ui/commit/40ed311e3aeb13e01973b902ab00f334ae99f9b6) Thanks [@stipsan](https://github.com/stipsan)! - fix(deps): update dependency motion to ^15.0.1

## 4.4.14

### Patch Changes

- [#3412](https://github.com/sanity-io/ui/pull/3412) [`8082249`](https://github.com/sanity-io/ui/commit/8082249846fd86885c7b4db34394af248d42ab41) Thanks [@stipsan](https://github.com/stipsan)! - Pin `csstype` to the exact version `styled-components` depends on, so the exported `CSSObject` stays assignable to styled-components' own types

## 4.4.13

### Patch Changes

- [#3404](https://github.com/sanity-io/ui/pull/3404) [`c657cfc`](https://github.com/sanity-io/ui/commit/c657cfca7eb48badfbfd1179c4508f43f0c620ac) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency motion to ^14.14.0

## 4.4.12

### Patch Changes

- [#3347](https://github.com/sanity-io/ui/pull/3347) [`e5fc19a`](https://github.com/sanity-io/ui/commit/e5fc19a2c3122eda3750a3907b57b86458bf4c61) Thanks [@Xapollon430](https://github.com/Xapollon430)! - Close the Autocomplete results when it becomes disabled and ignore any pending option selection while disabled.

- [#3351](https://github.com/sanity-io/ui/pull/3351) [`7ce8270`](https://github.com/sanity-io/ui/commit/7ce8270f8abd93c16a15ad359a1d4444748d5891) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency motion to ^14.13.0

- [#3345](https://github.com/sanity-io/ui/pull/3345) [`df9aab6`](https://github.com/sanity-io/ui/commit/df9aab60bc242f626252655c6698d72572a7b50d) Thanks [@stipsan](https://github.com/stipsan)! - Fix `Popover` crashing when its child forwards a ref that is null. A closed `Tooltip` does this: it forwards its floating card, which is not mounted yet, and React 19 passes that null to the ref callback `Popover` clones on for hover intent. `addEventListener` then ran on null. A null ref and a ref that moves to another element now detach any intent listeners already attached, and a null ref attaches none.

## 4.4.11

### Patch Changes

- [#3329](https://github.com/sanity-io/ui/pull/3329) [`212152e`](https://github.com/sanity-io/ui/commit/212152e8e1f24d36eb8e6e392a7259acde416a88) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency motion to ^14.12.0

- [#3305](https://github.com/sanity-io/ui/pull/3305) [`663f6a4`](https://github.com/sanity-io/ui/commit/663f6a473d049e1706d5d38f0afb7330a54c0b7b) Thanks [@stipsan](https://github.com/stipsan)! - Keep a `constrainSize` popover with no room in the area it is measured in, such as a submenu beside the scrolling menu its reference is in, from collapsing to a max width or height of zero. The boundary's cap still applies.

## 4.4.10

### Patch Changes

- [#3255](https://github.com/sanity-io/ui/pull/3255) [`cf691eb`](https://github.com/sanity-io/ui/commit/cf691ebd8e5b10aec0db25e8a71faa972e860624) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency motion to ^14.4.0

## 4.4.9

### Patch Changes

- [#3244](https://github.com/sanity-io/ui/pull/3244) [`f56583d`](https://github.com/sanity-io/ui/commit/f56583dc451711005d101373653cd14b0603399f) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency motion to ^14.3.0

## 4.4.8

### Patch Changes

- [#3235](https://github.com/sanity-io/ui/pull/3235) [`8a365a9`](https://github.com/sanity-io/ui/commit/8a365a987a8a766105b5aad874d26f493f6d256f) Thanks [@stipsan](https://github.com/stipsan)! - Fix app resets and base styles unexpectedly overriding Sanity UI's hover, focus, and selected states.
  
  `@sanity/ui/styles.css` now ships without CSS cascade layers, restoring the behavior from before 4.4.6. With layers, unlayered app styles took precedence over Sanity UI's styles—even when Sanity UI's selectors were more specific. Removing the layers lets specificity determine which styles win again. Class names are unchanged.
  
  **Check your stylesheet order:** Load `@sanity/ui/styles.css` before styled-components' `<style data-styled>` tags so custom overrides such as `styled(Button)` keep working. When selectors have equal specificity, the rule that appears later wins.
  
  Import the stylesheet in your app's entry point, before rendering. If your app loads CSS lazily or your framework controls stylesheet placement, verify the order in your browser's developer tools. See the README's “Load order” section for details.

## 4.4.7

### Patch Changes

- [#3228](https://github.com/sanity-io/ui/pull/3228) [`02f7d97`](https://github.com/sanity-io/ui/commit/02f7d97fe141ba094d631e5d6cfdd90c4208b2ed) Thanks [@stipsan](https://github.com/stipsan)! - Fix compatibility with Tailwind CSS v3 and other Panda CSS bundles by prefixing the CSS layer names in `@sanity/ui/styles.css` with `u-`. This prevents Tailwind build errors and keeps Sanity UI's layers separate from other libraries' layers. CSS class names are unchanged.

## 4.4.6

### Patch Changes

- [#3223](https://github.com/sanity-io/ui/pull/3223) [`7444091`](https://github.com/sanity-io/ui/commit/7444091c1880afbc1e7fe484dca845f9047ab2d3) Thanks [@stipsan](https://github.com/stipsan)!
  - Replace vanilla-extract with Panda CSS for much stronger guarantees against CSS class name collisions.
  - Put static CSS in CSS `@layer` so unlayered styled-components overrides take precedence even when the `<link rel="stylesheet">` for `@sanity/ui/styles.css` appears after `<style data-styled>` in the DOM. This prevents equal-specificity overrides from breaking in embedded Studios, such as those in Next.js, where stylesheet ordering can vary.

## 4.5.0-panda.2

### Patch Changes

- [#3218](https://github.com/sanity-io/ui/pull/3218) [`88c3a0e`](https://github.com/sanity-io/ui/commit/88c3a0ef76f57cdbc9472eb0fdf1c3ca55859025) Thanks [@stipsan](https://github.com/stipsan)! - Hash Panda-generated CSS variables (`hash: true`) for consistency with the class-name hashing that shipped in the previous release. This config defines no Panda tokens today, so the emitted stylesheet is unchanged, and hand-written theme custom properties such as `--arrow-size` keep their names. Generated style types now reject invalid CSS values.

- [#3217](https://github.com/sanity-io/ui/pull/3217) [`3da0799`](https://github.com/sanity-io/ui/commit/3da0799c1458058dd68ed293026f1939665ff77a) Thanks [@stipsan](https://github.com/stipsan)! - Prefix the hashed Panda class names of `@sanity/ui/styles.css` with `u-` (`display: flex` is now `u-HgOzd`), so they cannot coincide with the names of other Panda builds on the same page, and keep an append-only manifest of every class name ever emitted (`packages/ui/test/class-names/manifest.json`) so that no later release can reuse a name for a different style.

## 4.5.0-panda.1

### Patch Changes

- [#3211](https://github.com/sanity-io/ui/pull/3211) [`b288f96`](https://github.com/sanity-io/ui/commit/b288f965563a18ac35d7b867392fda86a47880b3) Thanks [@stipsan](https://github.com/stipsan)! - Omit the internal `#styled-system/*` import from the published package. It is a build-time alias for generated Panda files and is not part of the installed package.

## 4.5.0-panda.0

### Minor Changes

- [#3198](https://github.com/sanity-io/ui/pull/3198) [`78c268a`](https://github.com/sanity-io/ui/commit/78c268a8586c6f1babde8d49736552cb046f2d28) Thanks [@stipsan](https://github.com/stipsan)! - Replace vanilla-extract with Panda CSS for the static stylesheet (`@sanity/ui/styles.css`), emitted in Panda's default `@layer tokens` and `@layer utilities` cascade layers with content-hashed class names (`hash: {className: true}`). styled-components, public exports, component props, and theme CSS variables stay the same (`Arrow` uses `--arrow-size` in place of the previously hashed vanilla-extract `createVar()` custom property).

## 4.4.5

### Patch Changes

- [#3187](https://github.com/sanity-io/ui/pull/3187) [`862c41a`](https://github.com/sanity-io/ui/commit/862c41a1602f6af24bbc581db78f27b269fd1da1) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency motion to ^14.2.0

- [#3193](https://github.com/sanity-io/ui/pull/3193) [`0089d4d`](https://github.com/sanity-io/ui/commit/0089d4d4a21b97bb7effc6ca93866e1d5ea0dfd1) Thanks [@stipsan](https://github.com/stipsan)! - Fixes a bug where loading multiple versions of `@sanity/ui` 4.x on the same page could cause CSS class name collisions, making components display incorrectly.
  
  Starting with this release, generated CSS class names are guaranteed to be unique to each `@sanity/ui` version, so multiple versions can safely share a page without their styles clashing.
  
  No changes are needed in your code—keep importing `@sanity/ui/styles.css` as before.

## 4.4.4

### Patch Changes

- [#3169](https://github.com/sanity-io/ui/pull/3169) [`7276c74`](https://github.com/sanity-io/ui/commit/7276c74931e04252270338fe30a946dd012a179a) Thanks [@stipsan](https://github.com/stipsan)! - `Avatar`, `AvatarCounter`, `Button` and `Switch` now load more of their styles from `@sanity/ui/styles.css` instead of generating them with JavaScript at runtime. This reduces runtime styling work while keeping the combined JavaScript and CSS download size nearly unchanged.
  
  The components keep the same appearance, props and HTML structure. Theme-dependent and responsive styles continue to work as before, including `Button`'s `width="fill"` option.
  
  **When upgrading:**
  
  - Keep importing `@sanity/ui/styles.css` in your app's entry point.
  - If you customize these components with styled-components, make sure that stylesheet loads before styled-components' generated style tags. When your custom CSS targets an element with the same selector specificity as the library's CSS, the rule loaded last wins. For example, a `white-space` override in `styled(Button)` now depends on this order.
  
  This is the same stylesheet load-order requirement introduced for other components in 4.1.0 and 4.2.0. If your app already follows it, no changes are needed.

## 4.4.3

### Patch Changes

- [#3174](https://github.com/sanity-io/ui/pull/3174) [`513fe51`](https://github.com/sanity-io/ui/commit/513fe51bfb5a1b5decc2047cc1d8456858fb836c) Thanks [@stipsan](https://github.com/stipsan)! - Fix a regression introduced in 4.4.2 where calling `event.preventDefault()` in the button's `onClick` or `onKeyDown` handler stopped `MenuButton` from opening. These handlers still run first, but `preventDefault()` no longer blocks the menu from opening or toggling. To keep the menu closed, disable the button.

- [#3170](https://github.com/sanity-io/ui/pull/3170) [`246ad17`](https://github.com/sanity-io/ui/commit/246ad174836ad4936259e6bc8b48cc0b752c4092) Thanks [@stipsan](https://github.com/stipsan)! - Improve rendering performance by sharing common CSS across components instead of generating duplicate styles for each combination of props. This reduces the amount of CSS your app generates and the work needed to render it, especially on pages with many Sanity UI components.
  
  Across our Storybook stories in both light and dark mode, generated CSS was 77% smaller and style generation took 54% less time. In a server-rendering benchmark, generated CSS was 80% smaller and rendering took 63% less time. Results will vary by app.
  
  No changes to your code are needed to benefit from these improvements, and components using the built-in themes look the same.

## 4.4.2

### Patch Changes

- [#3138](https://github.com/sanity-io/ui/pull/3138) [`2340587`](https://github.com/sanity-io/ui/commit/23405874fcdc7f82c0abeaa5e29fe0dc30f4dfa0) Thanks [@stipsan](https://github.com/stipsan)! - Fix `Autocomplete` value syncing, responsiveness, and focus:
  
  - Apply `value` changes immediately without clearing a typed query when the parent echoes the current value.
  - Defer option component rendering when opening the list; filtering and `renderOption` still run before paint. Closing remains immediate.
  - Keep input focus when opening the list on focus, even if the selected option is a link or button.
  - Set `aria-activedescendant` only while the list is visible.

- [#3144](https://github.com/sanity-io/ui/pull/3144) [`4916f1e`](https://github.com/sanity-io/ui/commit/4916f1e33a38694d40bc47d05722bb6469a85586) Thanks [@stipsan](https://github.com/stipsan)! - Remove unnecessary `MenuButton` re-renders when registering elements or hiding and showing them with `<Activity>`, preventing delayed or skipped `<ViewTransition>` animations. Set the forwarded button ref on mount rather than one render later.

- [#3137](https://github.com/sanity-io/ui/pull/3137) [`20c5d3e`](https://github.com/sanity-io/ui/commit/20c5d3e8faadd2c94b7fe7d8373f44aa1ab0a1e5) Thanks [@stipsan](https://github.com/stipsan)! - Fix `MenuButton` event handling:
  
  - Preserve the button's `onClick`, `onKeyDown`, and `onMouseDown` handlers. They run first; `event.preventDefault()` skips the menu's default action.
  - Call `onOpen` and `onClose` during the triggering event, batching their state updates with the menu's. `onOpen` now runs before the menu renders, and callback errors are not caught by error boundaries.

- [#3139](https://github.com/sanity-io/ui/pull/3139) [`4bb2462`](https://github.com/sanity-io/ui/commit/4bb246276bfdf32620544a28ef3cc14fa53dea81) Thanks [@stipsan](https://github.com/stipsan)! - Fix `MenuGroup` state and styling:
  
  - Clear pressed and child-menu state as soon as a sibling becomes active.
  - Transition child-menu updates so slow rendering does not delay the item's highlight.
  - Activate the group when a click or `ArrowRight` opens its child menu, even without a preceding hover.
  - Only set `data-pressed` while pressed for `as="a"` and `as="div"`, fixing incorrect pressed styling on links.

- [#3143](https://github.com/sanity-io/ui/pull/3143) [`650ff7e`](https://github.com/sanity-io/ui/commit/650ff7e9db836a6c641842667a77ff6c14ecc07d) Thanks [@stipsan](https://github.com/stipsan)! - Remove unnecessary `Tooltip` and `Popover` re-renders when their reference element mounts or `<Activity>` hides or shows it, preventing delayed or skipped `<ViewTransition>` animations. Set child refs on mount and preserve them when `Popover` uses a separate `referenceElement`.

- [#3141](https://github.com/sanity-io/ui/pull/3141) [`153a456`](https://github.com/sanity-io/ui/commit/153a456e25942d02726fe4a67653e3a7ddad13c1) Thanks [@stipsan](https://github.com/stipsan)! - Fix `Popover` sizing:
  
  - Reduce extra renders when positioning or resizing.
  - Apply `constrainSize` and `matchReferenceWidth` changes on the next positioning pass, clearing the applied max height or matched width when disabled.
  - Clear stale max widths for zero-width boundaries and clamp negative sizes to zero.
  - Give calculated sizes precedence over conflicting `style` values; other styles still apply.

## 4.4.1

### Patch Changes

- [#3161](https://github.com/sanity-io/ui/pull/3161) [`fcf1e8c`](https://github.com/sanity-io/ui/commit/fcf1e8c45dde66fb4a128eac10701014767e2da2) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency motion to ^14.1.0

## 4.4.0

### Minor Changes

- [#3119](https://github.com/sanity-io/ui/pull/3119) [`62f1b90`](https://github.com/sanity-io/ui/commit/62f1b90e5fcdc572d3ddfc4e49366ff1e6d2e0d0) Thanks [@stipsan](https://github.com/stipsan)! - `Popover` (and with it `MenuButton`, `MenuGroup`, `Autocomplete` and `Breadcrumbs`) no longer pre-renders its closed content eagerly. Since v4, every closed popover rendered its card and `content` inside a hidden `<Activity>` boundary from the moment it mounted, so a page with many popovers that are never opened paid for all of that hidden DOM. Now nothing is rendered until the popover opens or is about to: the hidden pre-render starts when the reference element receives focus or a pointer enters or presses it, in a transition, so a click that follows right away is never held up by it. A popover that opens without any of that (programmatically, or with `open` set from the start) renders when it opens. Once rendered, a popover stays rendered while closed, as before, so the state of its `content` survives reopening.
  
  There is no option to pre-render eagerly or to skip the pre-render on intent. `Popover` is controlled through `open`, so a consumer that does not want its content rendered before it opens can leave `content` empty until then.
  
  Tests that read the content of a popover or menu that has never been opened or interacted with need to open it first: `expect(screen.getByText('Popover content')).not.toBeVisible()` only holds once the popover has rendered, before that `screen.queryByText('Popover content')` is `null`. Queries that skip inaccessible elements (`*ByRole`) need no change.

- [#2757](https://github.com/sanity-io/ui/pull/2757) [`2050b09`](https://github.com/sanity-io/ui/commit/2050b09e3f17b111bd2cbce105ab77586ba046f1) Thanks [@stipsan](https://github.com/stipsan)! - Add support for styled-components v7 while continuing to support v6.1 and later.

### Patch Changes

- [#3142](https://github.com/sanity-io/ui/pull/3142) [`45f91d5`](https://github.com/sanity-io/ui/commit/45f91d52d9788be4a192918551b6dd572fc6670e) Thanks [@stipsan](https://github.com/stipsan)! - `Breadcrumbs` opens and closes the popover with its collapsed items in a transition (`startTransition`), as every update of a `Popover`'s `open` should be. A closed popover pre-renders its content hidden, in a transition, once its reference element shows intent to open it; when `open` changes in a transition too, React keeps rendering that content in the background if the open comes before it is done, instead of rendering it synchronously in the click. Content that was pre-rendered already still shows in the first frame after the click.
  
  The `open` prop of `Popover` now documents this for consumers that control it themselves: set it inside `startTransition`, wrapping the state update itself (a `startTransition` around code that schedules the update for later, such as a timeout, does not reach it).

- [#3134](https://github.com/sanity-io/ui/pull/3134) [`0930b21`](https://github.com/sanity-io/ui/commit/0930b21388e0bfbc9d10f6dbd2898670d47abc2f) Thanks [@stipsan](https://github.com/stipsan)! - fix(dialog): scope click-outside and focus handling to the portal element the dialog renders into. `Dialog` now resolves its portal element with the same function as `Portal`, so a dialog with a `portal` name whose entry is missing falls back to the `default` portal element for its scoping, as it already did for rendering. Previously it resolved `null` in that case, which disabled the scoping: clicks and Escape presses from anywhere in the document closed the dialog, and focus leaving the boundary and portal elements after a click inside the dialog was not moved back.

- [#3125](https://github.com/sanity-io/ui/pull/3125) [`bd46862`](https://github.com/sanity-io/ui/commit/bd46862291bcbc37005836e3ead1c8ca0cb8e4d9) Thanks [@stipsan](https://github.com/stipsan)! - `ElementQuery` no longer reads `window.innerWidth` during render. It starts its `ResizeObserver` from a layout effect, so the browser delivers the element's width after layout and before the first paint, and it writes `data-eq-min` / `data-eq-max` onto the element from the observer callback instead of through state. The first paint now reflects the element's own width rather than the viewport's, a resize no longer re-renders the component, and the component is safe to render on the server.

- [#3131](https://github.com/sanity-io/ui/pull/3131) [`f2fd1dc`](https://github.com/sanity-io/ui/commit/f2fd1dcd4b7fb02260d4720f825dd4e195c77781) Thanks [@stipsan](https://github.com/stipsan)! - fix(hooks): keep `useMediaIndex` subscribed when the theme object changes but its breakpoints do not. The hook keyed its media query store on the identity of the theme's `media` array, so a different theme object with the same breakpoints (`buildTheme({media})` built per workspace or scheme, cloned or deserialized themes) tore down and re-created `media.length + 1` `MediaQueryList`s and `change` listeners in every subscribed hook. Equal breakpoint arrays now resolve to one canonical instance, so only an actual change of breakpoints re-subscribes.

- [#3129](https://github.com/sanity-io/ui/pull/3129) [`158f593`](https://github.com/sanity-io/ui/commit/158f59344771e76b0a1b1b84e3256eea915599e1) Thanks [@stipsan](https://github.com/stipsan)! - `Popover` only observes the size of its boundary element while it is open. Every popover used to subscribe to a `ResizeObserver` on the boundary from the moment it mounted, so a page with many closed popovers re-rendered all of them on every boundary resize. The boundary is measured synchronously when the popover opens, so its max width is right in the first painted frame, and followed while it stays open. Floating UI itself was already idle while closed (the floating element lives inside a hidden `<Activity>` boundary, which detaches its ref), so a closed popover now holds no boundary or Floating UI observation and no positioning listeners; the only thing it keeps are the intent listeners on its reference element until it has rendered once.
  
  The shared element size observer behind `useElementSize` now forgets an element once its last subscriber unsubscribes, so a later subscriber starts a new observation. It used to keep the element without an observer (or, when another subscriber had left last, keep an observer no one could stop), so a hook that resubscribed to the same element never received a size again.

- [#3127](https://github.com/sanity-io/ui/pull/3127) [`1c8fd85`](https://github.com/sanity-io/ui/commit/1c8fd85a83707b6253c4493ee1ef983e1659ea50) Thanks [@stipsan](https://github.com/stipsan)! - fix(tooltip): derive the hidden state from `disabled` and `content`, and size the tooltip with Floating UI. A tooltip is now hidden in the same render that disables it or empties its `content`, instead of an effect closing it one commit later. The hover state is kept, so a tooltip that is re-enabled (or given content) while its child is still hovered shows right away rather than on the next `mouseenter`. The max width is no longer measured into state from a layout effect; Floating UI's `size` middleware applies it inside the positioning pass, only while the tooltip is shown: the clipping width of the boundary element (or of the clipping ancestors, when there is none) within the viewport, capped to the portal element's width. Tooltips placed `left` or `right` are capped to the room on that side of the reference instead of the full boundary width, so they wrap rather than overlap the reference or spill out of the boundary.

- [#3116](https://github.com/sanity-io/ui/pull/3116) [`00f0467`](https://github.com/sanity-io/ui/commit/00f046729158b78583493cb31bfbbe40477eb4b8) Thanks [@stipsan](https://github.com/stipsan)! - fix(tooltip): keep the referred element mounted when `disabled` toggles. The disabled branch used to return the bare child while the enabled branch returned a fragment with the tooltip, so flipping `disabled` changed the tree shape and remounted the reference element (losing its DOM node, state and focus). Both branches now render the same fragment, with the tooltip slot empty while disabled.

## 4.3.3

### Patch Changes

- [#3117](https://github.com/sanity-io/ui/pull/3117) [`7b0c700`](https://github.com/sanity-io/ui/commit/7b0c7003e5f30556fc5cf461ab04574a04bb62dc) Thanks [@stipsan](https://github.com/stipsan)! - `Tooltip` measures the boundary, portal and `document.body` widths it caps its max width to only when it opens. Previously it read their `offsetWidth` on mount and whenever the boundary or portal element changed, and the React Compiler also lifted `portalElement?.offsetWidth` into a render-time memo dependency — a forced synchronous layout per tooltip per render, which adds up in forms with many tooltips.

## 4.3.2

### Patch Changes

- [#3102](https://github.com/sanity-io/ui/pull/3102) [`cda7f08`](https://github.com/sanity-io/ui/commit/cda7f08cb26070ff6a556e9b711a5dab1faef22b) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency motion to v14

## 4.3.1

### Patch Changes

- [#3100](https://github.com/sanity-io/ui/pull/3100) [`fb087b3`](https://github.com/sanity-io/ui/commit/fb087b3f9c25bf5c945330ab009d09cf4f45bb14) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency motion to ^13.5.1

## 4.3.0

### Minor Changes

- [#3077](https://github.com/sanity-io/ui/pull/3077) [`49f16c1`](https://github.com/sanity-io/ui/commit/49f16c19174a08388a9f786f457c28d808aec88e) Thanks [@stipsan](https://github.com/stipsan)! - `Avatar` renders its image with a native `<img>` instead of an svg `<image>` pattern fill, so React treats it like any other image: inside a `<ViewTransition>` (or a `<Suspense>` boundary that a transition reveals) React now waits for the avatar image to load, up to a timeout, before it commits, instead of animating an empty circle that the image later pops into. The circle clip, the card and avatar color strokes and the dashed `status="editing"` ring render as before.

### Patch Changes

- [#3078](https://github.com/sanity-io/ui/pull/3078) [`cdac1e4`](https://github.com/sanity-io/ui/commit/cdac1e490b1aabf88571313fd8c36216fb040377) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency motion to ^13.4.6

## 4.2.7

### Patch Changes

- [#3022](https://github.com/sanity-io/ui/pull/3022) [`3048289`](https://github.com/sanity-io/ui/commit/3048289c070a2bf5c81c3c8735f8b335214108b2) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency motion to ^13.4.4

## 4.2.6

### Patch Changes

- [#2996](https://github.com/sanity-io/ui/pull/2996) [`8cb631a`](https://github.com/sanity-io/ui/commit/8cb631ae86bdd75046e3abe7fca2213c5520b058) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency motion to ^13.4.3

## 4.2.5

### Patch Changes

- [#2973](https://github.com/sanity-io/ui/pull/2973) [`fde1653`](https://github.com/sanity-io/ui/commit/fde16533056cab695eb9ff0cd52db8c3c023ed25) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency motion to ^13.4.2

## 4.2.4

### Patch Changes

- [#2962](https://github.com/sanity-io/ui/pull/2962) [`a9fb87c`](https://github.com/sanity-io/ui/commit/a9fb87cad74344fa6d1600afd017431b884a7af7) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency motion to ^13.4.1

## 4.2.3

### Patch Changes

- [#2952](https://github.com/sanity-io/ui/pull/2952) [`1d0e8de`](https://github.com/sanity-io/ui/commit/1d0e8de500c2f795830be0a9b57289e41620d257) Thanks [@stipsan](https://github.com/stipsan)! - Add `data-ui` identifiers to internal styled-components hosts.

## 4.2.2

### Patch Changes

- [#2924](https://github.com/sanity-io/ui/pull/2924) [`5f3b645`](https://github.com/sanity-io/ui/commit/5f3b6455ec44974163a1604314e36930ddafb2c5) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency motion to ^13.4.0

## 4.2.1

### Patch Changes

- [#2886](https://github.com/sanity-io/ui/pull/2886) [`7766a79`](https://github.com/sanity-io/ui/commit/7766a79e611de375ad964c0c486f0e8b1883f2e1) Thanks [@stipsan](https://github.com/stipsan)! - Fix `Avatar` rendering the initials fallback for one frame after `src` changes away from an image that failed to load. The failed state now resets while rendering instead of in an effect, so the replacement image renders in the same commit as the new `src`.

- [#2894](https://github.com/sanity-io/ui/pull/2894) [`63a6ca0`](https://github.com/sanity-io/ui/commit/63a6ca0dcfffd523e8f2ca8beae7a10aa7e2202d) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update react monorepo to ^19.3.0

- [#2811](https://github.com/sanity-io/ui/pull/2811) [`9c7a1a7`](https://github.com/sanity-io/ui/commit/9c7a1a776494dc9d8dc4b26a34be56357d5e0421) Thanks [@stipsan](https://github.com/stipsan)! - Animate `Skeleton` shimmer with a CSS mask and `transform` instead of `background-position`.

- [#2884](https://github.com/sanity-io/ui/pull/2884) [`7056449`](https://github.com/sanity-io/ui/commit/7056449f9137e7f0681bf247c82f11acec16524d) Thanks [@stipsan](https://github.com/stipsan)! - `LayerProvider` tracks its child layers with a single `useReducer`, so registering or unregistering a child layer is one state update instead of two.

- [#2873](https://github.com/sanity-io/ui/pull/2873) [`8c64db2`](https://github.com/sanity-io/ui/commit/8c64db2eeed2adf57adbec0b71aa8a637c5331b4) Thanks [@stipsan](https://github.com/stipsan)! - Remove the `startTransition` wrappers around the `Autocomplete` and `TreeItem` element-ref state setters. They guarded against a "Maximum update depth exceeded" loop that only occurred on React 18, which is no longer supported since React 19.2 is the minimum version.
- Updated dependencies [[`63a6ca0`](https://github.com/sanity-io/ui/commit/63a6ca0dcfffd523e8f2ca8beae7a10aa7e2202d)]:
  - @sanity/icons@5.2.2

## 4.2.0

### Minor Changes

- [#2827](https://github.com/sanity-io/ui/pull/2827) [`4b81730`](https://github.com/sanity-io/ui/commit/4b8173036ab1133a8ff6099ebbe5b48d08d2957f) Thanks [@stipsan](https://github.com/stipsan)! - Move the remaining fully static styled-components CSS to [vanilla-extract](https://vanilla-extract.style/), served from `@sanity/ui/styles.css`: `Arrow`, `Avatar` and `AvatarStack`. Styles that read the theme or props stay on styled-components.
  
  No API changes. As with `SrOnly` and `Spinner` since 4.0.0, these components render unstyled unless the app imports the stylesheet once:
  
  ```js
  import "@sanity/ui/styles.css"
  ```

### Patch Changes

- [#2865](https://github.com/sanity-io/ui/pull/2865) [`0128e47`](https://github.com/sanity-io/ui/commit/0128e4725b37e11d305f454dab4e55d8840c5695) Thanks [@stipsan](https://github.com/stipsan)! - Stop `Layer` from overwriting `data-ui` on `Dialog` and `Tooltip`, and add identifiers on remaining component roots (`PopoverOverlay`, `ButtonLoading`, `ToastLoadingBar`, dialog regions, and `SpanWithTextOverflow`).

## 4.1.1

### Patch Changes

- [#2831](https://github.com/sanity-io/ui/pull/2831) [`c9141df`](https://github.com/sanity-io/ui/commit/c9141df70b3c230a625c9531f66c2f9cbd572ee3) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency motion to ^13.2.0

- [#2858](https://github.com/sanity-io/ui/pull/2858) [`340baad`](https://github.com/sanity-io/ui/commit/340baad921b81721763cafc646a70042eed68adb) Thanks [@stipsan](https://github.com/stipsan)! - Fix animated `Popover` and `Tooltip` (and thereby `MenuButton`) scaling from the center instead of the reference element every time they are shown after the first. The `transform-origin` computed by the floating-ui `origin` middleware is now applied as a plain CSS property instead of motion's `originX`/`originY` style keys, which motion resets to their initial (unpositioned) values whenever the `Activity`-hidden element re-mounts.

## 4.1.0

### Minor Changes

- [#2828](https://github.com/sanity-io/ui/pull/2828) [`7795b61`](https://github.com/sanity-io/ui/commit/7795b614dd3fbc77fa53a764ad81d11f4c3350be) Thanks [@stipsan](https://github.com/stipsan)! - Move fully static styled-components CSS to [vanilla-extract](https://vanilla-extract.style/), served from `@sanity/ui/styles.css`: `Autocomplete`, `Breadcrumbs`, `Button` (loading overlay), `Checkbox`, `Dialog`, `Hotkeys`, `Layer`, `Menu`, `MenuDivider`, `Radio`, `Select`, `Skeleton`, `Switch`, `Tab`, `TabList`, `TextArea`, `TextInput`, `Toast`, `Tooltip`, `TreeItem` and `VirtualList`. Styles that read the theme or props stay on styled-components. Equal-specificity overrides of those migrated components use doubled vanilla-extract class selectors (`&&`) where the library itself has to beat a runtime rule.
  
  `MenuDivider` is now a plain component rather than a `styled.hr`. `styled(MenuDivider)` wraps through `className` instead of extending the styled component, and `${MenuDivider}` component selectors no longer work.
  
  Equal-specificity consumer overrides of migrated components (for example `styled(Layer)` with `position: fixed`, or `styled(MenuDivider)` with `height: 20px`) win only if `@sanity/ui/styles.css` loads before styled-components' runtime style tags. That is the usual case when the stylesheet is in the entry chunk.
  
  As with `SrOnly` and `Spinner` since 4.0.0, these components render unstyled unless the app imports the stylesheet once:
  
  ```js
  import "@sanity/ui/styles.css"
  ```

### Patch Changes

- [#2839](https://github.com/sanity-io/ui/pull/2839) [`b2e6cc1`](https://github.com/sanity-io/ui/commit/b2e6cc1377d8ecdbeb10be44c2539fecbb2d49da) Thanks [@stipsan](https://github.com/stipsan)! - Add identifying `data-ui` attributes to Arrow, skeleton, and MenuDivider components.

## 4.0.7

### Patch Changes

- [#2792](https://github.com/sanity-io/ui/pull/2792) [`7258b02`](https://github.com/sanity-io/ui/commit/7258b02024d233c4270c59a55f813574796006c5) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency use-effect-event to ^2.0.4

- [#2782](https://github.com/sanity-io/ui/pull/2782) [`80d25c2`](https://github.com/sanity-io/ui/commit/80d25c2e4ebb2b6bb5c82eded7b0329663da8759) Thanks [@stipsan](https://github.com/stipsan)! - Fixed non-animated `Popover` and `Tooltip` cards inheriting motion variants from an animated ancestor popover, which left them stuck at `opacity: 0`. `MenuGroup` submenus inside a `MenuButton` with `popover={{animate: true}}` never became visible as a result.

## 4.0.6

### Patch Changes

- [#2753](https://github.com/sanity-io/ui/pull/2753) [`2dc0627`](https://github.com/sanity-io/ui/commit/2dc06270810e696ebbc2aeb4729cf3eba7c7ec28) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency motion to ^13.1.1

- [#2750](https://github.com/sanity-io/ui/pull/2750) [`63ed976`](https://github.com/sanity-io/ui/commit/63ed97631eba7989a6d647a039dfc7df4abe143a) Thanks [@stipsan](https://github.com/stipsan)! - fix(popover): animate popovers with the same simplicity as tooltips — only the card fades and scales, the content is no longer animated separately, so it can never get stuck invisible (SAPP-4314)

## 4.0.5

### Patch Changes

- [#2737](https://github.com/sanity-io/ui/pull/2737) [`465b379`](https://github.com/sanity-io/ui/commit/465b379531cea0fefb668ccddcd319851802d1cd) Thanks [@stipsan](https://github.com/stipsan)! - Build the published dist with the React Compiler running on `oxc-transform-react` (the native Rust port, via `@sanity/tsdown-config`'s new `reactCompiler.transform: 'oxc'`) instead of `babel-plugin-react-compiler`. The output is functionally equivalent — the Rust port tracks the latest React Compiler release, so memo-cache slot allocation differs slightly in places.

## 4.0.4

### Patch Changes

- [#2730](https://github.com/sanity-io/ui/pull/2730) [`3970a7e`](https://github.com/sanity-io/ui/commit/3970a7e6dd0b4dc53d78eca6ed789cf92e39ad7a) Thanks [@stipsan](https://github.com/stipsan)! - fix(popover): prevent animated popovers from getting stuck with invisible content when rapidly toggled, and start the content fade-in halfway through the card fade instead of after it

## 4.0.3

### Patch Changes

- [#2702](https://github.com/sanity-io/ui/pull/2702) [`e93ebeb`](https://github.com/sanity-io/ui/commit/e93ebebc030d3f6e4b6872496f8ccc30247138f6) Thanks [@stipsan](https://github.com/stipsan)! - Unset `max-width` on inline SVGs in `Text`, `Label`, `Heading`, and `Code` so CSS resets that set `max-width: 100%` no longer squash icons.

## 4.0.2

### Patch Changes

- [#2602](https://github.com/sanity-io/ui/pull/2602) [`adf0894`](https://github.com/sanity-io/ui/commit/adf0894ba356d15b2af522f4f86fe532b09b6f21) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency motion to ^13.1.0

## 4.0.1

### Patch Changes

- [#2655](https://github.com/sanity-io/ui/pull/2655) [`7dd3171`](https://github.com/sanity-io/ui/commit/7dd317198bd5c7826d5936b7303869c356f8a9af) Thanks [@stipsan](https://github.com/stipsan)! - refactor: reuse Spinner's vanilla-extract rotate animation for Autocomplete's loading icon instead of a styled-components `keyframes` duplicate

- [#2656](https://github.com/sanity-io/ui/pull/2656) [`55410de`](https://github.com/sanity-io/ui/commit/55410ded964ac0406c0441e0256d834c7cb5f2f6) Thanks [@stipsan](https://github.com/stipsan)! - Require `styled-components` 6.1 or later. The peer dependency is now `^6.1` instead of `^5.2 || ^6`. v4.0.0 already required v6 — it imports the named `styled` export and v6-only types such as `ExecutionContext`, neither of which exist in v5 — but the peer range still allowed `^5.2` and the 4.0.0 release notes forgot to mention the dropped v5 support. The new range also excludes 6.0.x, which ships the Babel macro (and with it the entire `@babel/*` toolchain) as runtime dependencies until 6.1.0 removed it, and whose last release, 6.0.9, was published without its type declarations. See the [migration guide](https://github.com/sanity-io/ui/blob/main/MIGRATION.md#1-upgrade-the-runtime).

## 4.0.0

### Major Changes

- [#2505](https://github.com/sanity-io/ui/pull/2505) [`6069d4e`](https://github.com/sanity-io/ui/commit/6069d4e61a01da3a5124a3c4f68e3c530497912d) Thanks [@stipsan](https://github.com/stipsan)! - **`@sanity/ui` 4.0.** The full upgrade procedure is in the [migration guide](https://github.com/sanity-io/ui/blob/main/MIGRATION.md). TypeScript walks you through most of it: every removed or moved API stays in the types as a `@deprecated` tombstone whose message names its replacement.

  **ESM-only. Node.js 22.12+ required.**

  - The CommonJS build (`.cjs` / `.d.cts`) and the `require` export condition are removed — the package now ships ESM only.
  - Node.js below 22.12 is no longer supported (`engines` is now `>=22.12`, matching `sanity`).
  - TypeScript needs an `exports`-aware `moduleResolution` (`node16`, `nodenext`, or `bundler`): v4 resolves everything through package `exports` and no longer ships `typesVersions`, so the legacy `node` (node10) mode cannot resolve the subpath entry points' types.
  - What to do: run Node.js 22.12 or later — that's it. Modern Node supports `require(esm)`, so `require('@sanity/ui')` keeps working; things only break if the Node.js version is too old.

  **React 19.2+ required.**

  - Peer dependency ranges are tightened to `react: ^19.2` and `react-dom: ^19.2`. The 19.2 floor is set by the new [`<Activity>`](https://react.dev/reference/react/Activity) component, which shipped in React 19.2.0 and which v4 uses to keep closed `Tooltip` and `Popover` content mounted.
  - Components are compiled with the React Compiler targeting `'19'`, which uses React's built-in runtime — the `react-compiler-runtime` dependency is dropped.
  - What to do: upgrade `react` and `react-dom` to 19.2 or later. No code changes needed.

  **New required import: `@sanity/ui/styles.css`.**

  Static styles (the ones that don't depend on theme or props) are now extracted into a stylesheet at build time instead of being injected at runtime. The stylesheet is **not** loaded automatically — add this import once, next to where the app renders `<ThemeProvider>`:

  ```js
  import "@sanity/ui/styles.css";
  ```

  Without it, `SrOnly`, `Spinner` and internal text-overflow styling render unstyled. These components have moved off styled-components — more components follow in future 4.x minors, and UI5 ships without styled-components or any other runtime CSS-in-JS.

  **Heavy components moved out of the root entry point.**

  Importing `@sanity/ui` no longer pulls in `@floating-ui/react-dom`, `motion` or `react-refractor` — even without bundler treeshaking. What moved where:

  - `@sanity/ui/toast` — `Toast`, `ToastProvider`, `useToast` (motion)
  - `@sanity/ui/popover` — `Popover` (@floating-ui/react-dom, motion)
  - `@sanity/ui/tooltip` — `Tooltip`, `TooltipDelayGroupProvider`, `useTooltipDelayGroup` (@floating-ui/react-dom, motion)
  - `@sanity/ui/menu` — `Menu`, `MenuButton`, `MenuDivider`, `MenuGroup`, `MenuItem` (renders `Popover`)
  - `@sanity/ui/autocomplete` — `Autocomplete` (renders `Popover`)
  - `@sanity/ui/breadcrumbs` — `Breadcrumbs` (renders `Popover`)
  - `@sanity/ui/code` — `Code` (lazy-loads react-refractor)

  Prop, context and message types moved along with their components (`PopoverProps`, `ToastParams`, `MenuItemProps`, `AutocompleteState`, `TooltipDelayGroupContextValue`, …). Update the imports:

  ```diff
  -import {MenuButton, ToastProvider, useToast} from '@sanity/ui'
  +import {MenuButton} from '@sanity/ui/menu'
  +import {ToastProvider, useToast} from '@sanity/ui/toast'
  ```

  Also part of this change: `ErrorBoundary` renders a plain `<pre><code>` instead of the `Code` primitive, keeping the root entry free of the `react-refractor` module graph.

  **Deprecated props, hooks, and components are removed.**

  Removed props stay on the public types as `@deprecated` `never`, so you get the migration message instead of a bare "does not exist" error. The removed hooks and `ConditionalWrapper` are still exported but throw when called. What to replace:

  - `space` → `gap`
  - Grid `columns` / `rows` / `column*` / `row*` → `gridTemplateColumns` / `gridTemplateRows` / `gridColumn*` / `gridRow*`
  - Menu `focusFirst` / `focusLast` → `shouldFocus`
  - MenuButton top-level popover props → `popover={{…}}`
  - Popover `boundaryElement` → `floatingBoundary` / `referenceBoundary` (and `BoundaryElementProvider` for max-width / `constrainSize`)
  - Tooltip `allowedAutoPlacements` → `fallbackPlacements`
  - `useClickOutside` → `useClickOutsideEvent`
  - `useElementRect` → `useElementSize`
  - `useForwardedRef` → `useRef` + `useImperativeHandle`
  - `useArrayProp(value)` → `Array.isArray(value) ? value : [value]`
  - `ConditionalWrapper` → inline the conditional wrapping logic

  **The private `@sanity/ui/_visual-editing` entry point is removed.**

  Import from `@sanity/ui` instead — except the moved components (`Menu`, `MenuDivider`, `MenuGroup`, `MenuItem`, `Popover`), which now live on `@sanity/ui/menu` and `@sanity/ui/popover`. The slim subset is no longer needed: `displayName` side effects are gone, so unused components tree-shake out of consuming bundles.

  **The `@juggle/resize-observer` polyfill is removed — the native `ResizeObserver` is used directly.**

  The internal `_ResizeObserver` export is gone. If you imported it, use the global `ResizeObserver` instead.

  **`Tooltip` and `Popover` keep closed content mounted with React's `<Activity>`.**

  - Internal state is preserved and hidden content pre-renders while closed.
  - With `animate` enabled, hiding is deferred until exit animations finish (via `AnimateActivity`, vendored from Motion).
  - Watch out: popovers with recursive `content` must gate the recursion on `open` — otherwise they render an infinitely deep hidden tree.
  - Watch out: tests have to assert on visibility instead of existence, since `<Activity mode="hidden">` keeps closed content in the DOM and hides it with `display: none`. In end-to-end tests, `await expect(page.getByText('Tooltip content')).toHaveCount(0)` becomes `await expect(page.getByText('Tooltip content')).toBeHidden()`; in unit tests, `expect(screen.queryByText('Tooltip content')).not.toBeInTheDocument()` becomes `expect(screen.getByText('Tooltip content')).not.toBeVisible()`. Queries that skip inaccessible elements (`*ByRole`, `getByRole()`) need no change — `display: none` keeps closed content out of the accessibility tree.

  **All components are plain function components — `ref` is a regular prop (React 19 semantics).**

  Refs keep working exactly as before. The one observable change: components no longer pass `react-is` checks such as `isForwardRef`.

## 3.5.2

### Patch Changes

- [#2637](https://github.com/sanity-io/ui/pull/2637) [`df34007`](https://github.com/sanity-io/ui/commit/df34007552a4c195ab2eacce0aff7a7139624c6e) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency vite to ^8.2.1

- [#2609](https://github.com/sanity-io/ui/pull/2609) [`c3726c9`](https://github.com/sanity-io/ui/commit/c3726c9ce471cd793ca8d7731c2f433d206031d7) Thanks [@stipsan](https://github.com/stipsan)! - fix(deps): update dependency motion to ^13.0.0

  Motion 13 no longer loads the optional `@emotion/is-prop-valid` dependency to decide which props a
  `motion` component forwards to the DOM; it now only does so when an `isValidProp` function is passed
  to `MotionConfig`. `@sanity/ui` composes motion the way the upgrade guide recommends
  (`motion.create(StyledComponent)`, never `styled(motion.div)`), so its own components are unaffected:
  for custom components motion still forwards every non-motion prop and lets the styled component
  filter, exactly as before. Apps that wrap a DOM-level motion component in a CSS-in-JS factory —
  `styled(motion.div)` — may need to pass `isValidProp` to `MotionConfig`, use transient props, or
  reverse the composition.

- [#2632](https://github.com/sanity-io/ui/pull/2632) [`5207572`](https://github.com/sanity-io/ui/commit/52075727765ec68b2a718c0b9d9220feaf48df4f) Thanks [@stipsan](https://github.com/stipsan)! - fix(deps): update dependency styled-components to ^6.5.0

  styled-components 6.5 tightens polymorphic call-site and `style` prop typing. Adjust `@sanity/ui` for the new checks: narrow `as` at `Box`/`VirtualList` call sites to avoid TS2589, align `Card`'s `$tone`/`$muted` with the values actually passed, and drop now-unnecessary assertions on `motion.create(Card)` wrappers.

## 3.5.1

### Patch Changes

- [#2496](https://github.com/sanity-io/ui/pull/2496) [`1ecf846`](https://github.com/sanity-io/ui/commit/1ecf846993c94f671856cb09e01caa93a3d7cece) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency motion to ^12.43.0

## 3.5.0

### Minor Changes

- [#2457](https://github.com/sanity-io/ui/pull/2457) [`834c3d6`](https://github.com/sanity-io/ui/commit/834c3d688bd3eeec2af4db6065087885e5b7bb6d) Thanks [@stipsan](https://github.com/stipsan)! - `TreeItem` accepts a new `linkProps` prop with additional props for the link element that is rendered when `href` is set — for example `next/link`'s `prefetch`: `<TreeItem linkAs={Link} linkProps={{prefetch: true}} href="…">`. Props controlled by `TreeItem` itself (`href`, `role`, `tabIndex`, `aria-expanded` and the ref) take precedence.

- [#2440](https://github.com/sanity-io/ui/pull/2440) [`e72e56b`](https://github.com/sanity-io/ui/commit/e72e56b7897f0c4089d5518f34f343b640f39a57) Thanks [@stipsan](https://github.com/stipsan)! - Ship a `'use client'` directive on the `@sanity/ui` and `@sanity/ui/_visual-editing` entrypoints so React Compiler output loads correctly under Next.js App Router / RSC. Components can now be rendered directly from Server Components without a hand-written client wrapper. `@sanity/ui/theme` is left unmarked — it remains a pure theme-token export safe for Server Components.

### Patch Changes

- [#2461](https://github.com/sanity-io/ui/pull/2461) [`cf1a9d0`](https://github.com/sanity-io/ui/commit/cf1a9d0f9c4e71e6339ae7a84152616206ddd8e2) Thanks [@stipsan](https://github.com/stipsan)! - fix: replace deprecated external APIs instead of suppressing them

  - `Toast` now orchestrates its child animations with `delayChildren: stagger(interval)` instead of `motion`'s deprecated `staggerChildren`.
  - `useForwardedRef` and the internal menu controller type refs as `RefObject` instead of React's deprecated `MutableRefObject` (identical shape, so no API change).
  - `Toast` and `Autocomplete` pass `gap` instead of the deprecated `space` prop internally.

- [#2457](https://github.com/sanity-io/ui/pull/2457) [`834c3d6`](https://github.com/sanity-io/ui/commit/834c3d688bd3eeec2af4db6065087885e5b7bb6d) Thanks [@stipsan](https://github.com/stipsan)! - `TreeItem` now renders custom link components passed via `linkAs` correctly. Previously the internal styled wrapper forwarded a stray `as="a"` prop to the custom component — breaking components like `next/link`, which interpret `as` as a URL override — and dropped the `display: block`/`text-decoration: none` styles from the rendered link. `<TreeItem linkAs={Link} href="…">` now behaves like `<Button as={Link} href="…">`.

## 3.4.5

### Patch Changes

- [#2445](https://github.com/sanity-io/ui/pull/2445) [`f4766f9`](https://github.com/sanity-io/ui/commit/f4766f98391ec0c7dded069d9f7bfb7427918ec6) Thanks [@stipsan](https://github.com/stipsan)! - Make `react-is` a regular dependency instead of a peer dependency

## 3.4.4

### Patch Changes

- [#2408](https://github.com/sanity-io/ui/pull/2408) [`3989592`](https://github.com/sanity-io/ui/commit/3989592b8537a331f5a3bddd603ca91236ecf39b) Thanks [@stipsan](https://github.com/stipsan)! - The package now declares `"type": "module"`. It continues to ship both ESM (`import`) and CJS (`require`) builds with identical entry points and named exports — only the file extensions in `dist` changed: the ESM build is now `.js`/`.d.ts` (was `.mjs`/`.d.mts`) and the CJS build is now `.cjs`/`.d.cts` (was `.js`/`.d.ts`).

- Updated dependencies [[`3989592`](https://github.com/sanity-io/ui/commit/3989592b8537a331f5a3bddd603ca91236ecf39b)]:
  - @sanity/color@3.0.8

## 3.4.3

### Patch Changes

- [#2435](https://github.com/sanity-io/ui/pull/2435) [`f3638b5`](https://github.com/sanity-io/ui/commit/f3638b5157b8ddf69633c42e40d346d23561ed68) Thanks [@stipsan](https://github.com/stipsan)! - Remove the `displayName` assignments that followed every component definition. As top-level `Component.displayName = '…'` statements in the published dist they were side effects that pinned every component into consuming bundles, defeating tree-shaking of unused components (see [sanity-io/visual-editing#3535](https://github.com/sanity-io/visual-editing/pull/3535) for the kind of workaround this forced downstream). They were also redundant: every component is declared as a named function (e.g. `forwardRef(function Button(…) {…})`), so React DevTools derives the exact same name from `Function.name` — the build now passes `keepNames` so those function names survive into the dist.

  If you profile or debug production builds with React DevTools and want component names to survive your own app's minification, configure the bundler to keep identifier names instead of relying on `displayName`, e.g. in Vite:

  ```ts
  export default defineConfig({
    // Allows running React Profiler and better debugging
    resolve: {
      alias: { "react-dom/client": require.resolve("react-dom/profiling") },
    },
    build: {
      // Enable production source maps to easier debug deployed test studios
      sourcemap: true,
      rolldownOptions: {
        output: {
          // Disabling `mangle` (while keeping compression and whitespace removal) ensures that
          // the React DevTools components inspector has readable component names.
          // This overrides the `build.minify: 'oxc'` default set by `sanity build`, replacing
          // `esbuild: {minifyIdentifiers: false}` which the rolldown-powered Vite silently ignores.
          minify: { compress: true, mangle: false, codegen: true },
        },
      },
    },
  });
  ```

## 3.4.2

### Patch Changes

- Updated dependencies [[`18c0323`](https://github.com/sanity-io/ui/commit/18c03236ad559cff62c41ea103ce73154088e199)]:
  - @sanity/icons@5.2.1

## 3.4.1

### Patch Changes

- Updated dependencies [[`528c3c9`](https://github.com/sanity-io/ui/commit/528c3c9fc5360ba313c2fa73261e9b476cab3154)]:
  - @sanity/color@3.0.7

## 3.4.0

### Minor Changes

- [#2410](https://github.com/sanity-io/ui/pull/2410) [`e151988`](https://github.com/sanity-io/ui/commit/e151988c4628f6249cb2ac0d9e57dccbe5557187) Thanks [@stipsan](https://github.com/stipsan)! - update dependency @sanity/icons to ^5.2.0

  `@sanity/ui` now imports every icon from its per-icon export path (e.g. `@sanity/icons/Close`) instead of the root barrel, so only the handful of icons the components actually render are pulled into your bundle.

### Patch Changes

- [#2409](https://github.com/sanity-io/ui/pull/2409) [`4f7947b`](https://github.com/sanity-io/ui/commit/4f7947bdb137d8768e95472ce6ce8ff49118f04e) Thanks [@stipsan](https://github.com/stipsan)! - fix(deps): update dependency styled-components to ^6.4.4

## 3.3.6

### Patch Changes

- [#2336](https://github.com/sanity-io/ui/pull/2336) [`94b067c`](https://github.com/sanity-io/ui/commit/94b067cb87c39bf1ca337df9e2695a9e9d5455f2) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency @floating-ui/react-dom to ^2.1.9

- [#2377](https://github.com/sanity-io/ui/pull/2377) [`20893cd`](https://github.com/sanity-io/ui/commit/20893cda81b108454e429056e0a0c68dbfda3f69) Thanks [@stipsan](https://github.com/stipsan)! - Remove unused `esm.sh` property from package.json

## 3.3.5

### Patch Changes

- [#2275](https://github.com/sanity-io/ui/pull/2275) [`6546a45`](https://github.com/sanity-io/ui/commit/6546a45cf4060cc507443bc1c3a2b00b92d50c89) Thanks [@stipsan](https://github.com/stipsan)! - fix(build): restore named exports in `dist/theme.d.ts` so `import {buildTheme} from '@sanity/ui/theme'` type-checks again (TS2460). Shared chunks are now emitted to `dist/_chunks/` so they can no longer take an entry point's `.d.ts` filename.

## 3.3.4

### Patch Changes

- [#2267](https://github.com/sanity-io/ui/pull/2267) [`5553766`](https://github.com/sanity-io/ui/commit/55537662c4f8de3939474d0f8cb77e7db6a85589) Thanks [@stipsan](https://github.com/stipsan)! - fix(deps): update dependency csstype to ^3.2.3, and use regular `styled-components` instead of the `@sanity/styled-components` fork for development and testing

## 3.3.3

### Patch Changes

- [#2250](https://github.com/sanity-io/ui/pull/2250) [`9211258`](https://github.com/sanity-io/ui/commit/9211258c4b73ed37b14dcdffd3760eaced0cd87a) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency @floating-ui/react-dom to ^2.1.8

- [#2255](https://github.com/sanity-io/ui/pull/2255) [`129e9fa`](https://github.com/sanity-io/ui/commit/129e9fa72cc0c641da423443ec7a08db0703a487) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency @sanity/icons to ^3.8.0

- [#2257](https://github.com/sanity-io/ui/pull/2257) [`2f3bc04`](https://github.com/sanity-io/ui/commit/2f3bc040d8821abcf6dde24e13252cd3c512328c) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency motion to ^12.42.2

- [#2242](https://github.com/sanity-io/ui/pull/2242) [`e301806`](https://github.com/sanity-io/ui/commit/e3018067640459bb05b4c03c9262e565eaae5a4d) Thanks [@stipsan](https://github.com/stipsan)! - The npm package no longer ships the `src` and `exports` folders — only `dist` (plus `package.json`, `README.md`, and `LICENSE`) is published. Nothing resolvable referenced those folders: the published `exports` map points exclusively at `dist`, and the JS sourcemaps embed `sourcesContent`. This cuts the unpacked package size roughly in half.

## 3.3.2

### Patch Changes

- [#2220](https://github.com/sanity-io/ui/pull/2220) [`edb7248`](https://github.com/sanity-io/ui/commit/edb7248a6e0c3d61c441a28e1f6dbabb5578bb94) Thanks [@stipsan](https://github.com/stipsan)! - The package is now built with [tsdown](https://tsdown.dev). It continues to ship both CJS (`require`) and ESM (`import`) builds with identical entry points and named exports.

## 3.3.1

### Patch Changes

- [#2216](https://github.com/sanity-io/ui/pull/2216) [`e5e508a`](https://github.com/sanity-io/ui/commit/e5e508a3875c672b3e4b84bd807e5ecf443e1422) Thanks [@stipsan](https://github.com/stipsan)! - Set up Changesets-based releases with npm trusted publishing. No runtime changes.

## [3.3.0](https://github.com/sanity-io/ui/compare/v3.2.0...v3.3.0) (2026-07-01)

### Features

- backport polymorphic `as` typings from v4 ([#2209](https://github.com/sanity-io/ui/issues/2209)) ([ae60285](https://github.com/sanity-io/ui/commit/ae6028547003767cf383050bbe9664cb9ba0fb34))

## [3.2.0](https://github.com/sanity-io/ui/compare/v3.1.14...v3.2.0) (2026-05-04)

### Features

- `space`, `columns`, `rows` and box grid item deprecation warnings ([#2182](https://github.com/sanity-io/ui/issues/2182)) ([2e2013e](https://github.com/sanity-io/ui/commit/2e2013e859d58ab682b2ada8a5a49e98e5d23a7d)), closes [#2184](https://github.com/sanity-io/ui/issues/2184)

## [3.1.14](https://github.com/sanity-io/ui/compare/v3.1.13...v3.1.14) (2026-03-16)

### Bug Fixes

- **useDelayedState:** cancel timeouts on unmount ([#2181](https://github.com/sanity-io/ui/issues/2181)) ([ec8beba](https://github.com/sanity-io/ui/commit/ec8bebabd37d6ebf740e4695008205751f5c47b1))

## [3.1.13](https://github.com/sanity-io/ui/compare/v3.1.12...v3.1.13) (2026-02-25)

### Bug Fixes

- lazily compute color themes, tones, v0 colors ([#2177](https://github.com/sanity-io/ui/issues/2177)) ([31ec324](https://github.com/sanity-io/ui/commit/31ec324035f624fe04493cdf8c32179e2dc9be0d))

## [3.1.12](https://github.com/sanity-io/ui/compare/v3.1.11...v3.1.12) (2026-02-25)

### Bug Fixes

- match storybook output to Vercel config ([#2178](https://github.com/sanity-io/ui/issues/2178)) ([c911333](https://github.com/sanity-io/ui/commit/c911333ab9bc1c673bb1ad48d0a6c2f56291866a))

## [3.1.11](https://github.com/sanity-io/ui/compare/v3.1.10...v3.1.11) (2025-10-21)

### Bug Fixes

- **deps:** replace `framer-motion` with `motion/react` ([cc49ab6](https://github.com/sanity-io/ui/commit/cc49ab6079f335ca46c86bda69a09d373e264834))

## [3.1.10](https://github.com/sanity-io/ui/compare/v3.1.9...v3.1.10) (2025-10-13)

### Bug Fixes

- **deps:** upgrade to React Compiler v1 ([#2133](https://github.com/sanity-io/ui/issues/2133)) ([c568d59](https://github.com/sanity-io/ui/commit/c568d5990e81a411d392829cd6ed8a7541f6ff5d))

## [3.1.9](https://github.com/sanity-io/ui/compare/v3.1.8...v3.1.9) (2025-10-13)

### Bug Fixes

- **deps:** update dependency framer-motion to ^12.23.24 (main) ([#2128](https://github.com/sanity-io/ui/issues/2128)) ([4ac4680](https://github.com/sanity-io/ui/commit/4ac468017bab8b908992417b1991904136d88393))

## [3.1.8](https://github.com/sanity-io/ui/compare/v3.1.7...v3.1.8) (2025-09-26)

### Bug Fixes

- **deps:** update dependency framer-motion to ^12.23.22 (main) ([#2109](https://github.com/sanity-io/ui/issues/2109)) ([2d605cf](https://github.com/sanity-io/ui/commit/2d605cfa224eb7a59b59fdeb1858edb7c78a58a6))

## [3.1.7](https://github.com/sanity-io/ui/compare/v3.1.6...v3.1.7) (2025-09-25)

### Bug Fixes

- **deps:** update dependency framer-motion to ^12.23.21 (main) ([#2101](https://github.com/sanity-io/ui/issues/2101)) ([0ee41d2](https://github.com/sanity-io/ui/commit/0ee41d265d815fde1249da686f30b1c079121282))

## [3.1.6](https://github.com/sanity-io/ui/compare/v3.1.5...v3.1.6) (2025-09-23)

### Bug Fixes

- **deps:** update dependency framer-motion to ^12.23.19 (main) ([#2097](https://github.com/sanity-io/ui/issues/2097)) ([43a8ee2](https://github.com/sanity-io/ui/commit/43a8ee26f90da75f6459b96c2ea875f8bf9955ba))

## [3.1.5](https://github.com/sanity-io/ui/compare/v3.1.4...v3.1.5) (2025-09-22)

### Bug Fixes

- **deps:** update dependency framer-motion to ^12.23.18 (main) ([#2084](https://github.com/sanity-io/ui/issues/2084)) ([cd740ab](https://github.com/sanity-io/ui/commit/cd740abe6eac050c672720159053d7d0019d950a))

## [3.1.4](https://github.com/sanity-io/ui/compare/v3.1.3...v3.1.4) (2025-09-19)

### Bug Fixes

- **deps:** update dependency framer-motion to ^12.23.16 (main) ([#2080](https://github.com/sanity-io/ui/issues/2080)) ([11bc8d0](https://github.com/sanity-io/ui/commit/11bc8d0ce67baa6c6b8b80de143296a2c214cecf))

## [3.1.3](https://github.com/sanity-io/ui/compare/v3.1.2...v3.1.3) (2025-09-18)

### Bug Fixes

- react 18 regression ([#2075](https://github.com/sanity-io/ui/issues/2075)) ([5aa8489](https://github.com/sanity-io/ui/commit/5aa8489c1ecf2f682c4daf991f919bdc76f1df02))

## [3.1.2](https://github.com/sanity-io/ui/compare/v3.1.1...v3.1.2) (2025-09-18)

### Bug Fixes

- **deps:** update dependency framer-motion to ^12.23.15 (main) ([#2064](https://github.com/sanity-io/ui/issues/2064)) ([ee0ca00](https://github.com/sanity-io/ui/commit/ee0ca00e18ef0eff52d505fdad6681ef30c49e57))

## [3.1.1](https://github.com/sanity-io/ui/compare/v3.1.0...v3.1.1) (2025-09-18)

### Bug Fixes

- **deps:** update React Compiler dependencies 🤖 ✨ ([#2060](https://github.com/sanity-io/ui/issues/2060)) ([194e9dc](https://github.com/sanity-io/ui/commit/194e9dc2fbbd5fa2e950af0e8efc1148dc3b6dba))

## [3.1.0](https://github.com/sanity-io/ui/compare/v3.0.14...v3.1.0) (2025-09-12)

### Features

- add options prop to useGlobalKeyDown ([#2061](https://github.com/sanity-io/ui/issues/2061)) ([7fd41e0](https://github.com/sanity-io/ui/commit/7fd41e0cb477aea6e198082c1cb4513b714757c9))

## [3.0.14](https://github.com/sanity-io/ui/compare/v3.0.13...v3.0.14) (2025-09-05)

### Bug Fixes

- remove `useArrayProp` usage ([#2055](https://github.com/sanity-io/ui/issues/2055)) ([d693ec7](https://github.com/sanity-io/ui/commit/d693ec781733bb0ebe5800f2725f872148a03f2a))

## [3.0.13](https://github.com/sanity-io/ui/compare/v3.0.12...v3.0.13) (2025-09-05)

### Bug Fixes

- handle `react-hooks/set-state-in-effect` ([#2054](https://github.com/sanity-io/ui/issues/2054)) ([dd7c347](https://github.com/sanity-io/ui/commit/dd7c34778b1f24ee348a841d056c1306e86b70ac))

## [3.0.12](https://github.com/sanity-io/ui/compare/v3.0.11...v3.0.12) (2025-09-05)

### Bug Fixes

- handle `react-hooks/preserve-manual-memoization` ([#2053](https://github.com/sanity-io/ui/issues/2053)) ([c797d2b](https://github.com/sanity-io/ui/commit/c797d2bb3753f1d0b5bd3f0a38f7ef595a28b6f8))

## [3.0.11](https://github.com/sanity-io/ui/compare/v3.0.10...v3.0.11) (2025-09-04)

### Bug Fixes

- handle `react-hooks/refs` ([#2052](https://github.com/sanity-io/ui/issues/2052)) ([630922b](https://github.com/sanity-io/ui/commit/630922b64fa77f09786a73351f6990b8213026ae))

## [3.0.10](https://github.com/sanity-io/ui/compare/v3.0.9...v3.0.10) (2025-09-04)

### Bug Fixes

- add `displayName` to `React.createContext` ([#2047](https://github.com/sanity-io/ui/issues/2047)) ([1232e9b](https://github.com/sanity-io/ui/commit/1232e9bda32156cded992d43023a2fcbffc6fac8))

## [3.0.9](https://github.com/sanity-io/ui/compare/v3.0.8...v3.0.9) (2025-09-04)

### Bug Fixes

- **deps:** update React Compiler dependencies 🤖 ✨ ([#2044](https://github.com/sanity-io/ui/issues/2044)) ([56ed2c8](https://github.com/sanity-io/ui/commit/56ed2c834d08a1e5dc3deb21e4f54510d19f3ff4))

## [3.0.8](https://github.com/sanity-io/ui/compare/v3.0.7...v3.0.8) (2025-08-27)

### Bug Fixes

- **deps:** update dependency @floating-ui/react-dom to ^2.1.6 (main) ([#1985](https://github.com/sanity-io/ui/issues/1985)) ([ec2bb11](https://github.com/sanity-io/ui/commit/ec2bb11b3f62d0bdbeffbfda6533422f24c1c014))

## [3.0.7](https://github.com/sanity-io/ui/compare/v3.0.6...v3.0.7) (2025-08-14)

### Bug Fixes

- allow v20 in node engines ([7a0d198](https://github.com/sanity-io/ui/commit/7a0d198b9f33c556f75df0b2bf3c28c330efd346))

## [3.0.6](https://github.com/sanity-io/ui/compare/v3.0.5...v3.0.6) (2025-08-08)

### Bug Fixes

- specify required node v22 minor as well ([b040a77](https://github.com/sanity-io/ui/commit/b040a777fb35bf7aa1dec32a2a3717b2962106ab))

## [3.0.5](https://github.com/sanity-io/ui/compare/v3.0.4...v3.0.5) (2025-07-30)

### Bug Fixes

- **deps:** update dependency @floating-ui/react-dom to ^2.1.5 (main) ([#1858](https://github.com/sanity-io/ui/issues/1858)) ([f9032e7](https://github.com/sanity-io/ui/commit/f9032e7ca3649710d1725dc5fffb469c32859448))

## [3.0.4](https://github.com/sanity-io/ui/compare/v3.0.3...v3.0.4) (2025-07-30)

### Bug Fixes

- **deps:** update dependency framer-motion to ^12.23.12 (main) ([#1859](https://github.com/sanity-io/ui/issues/1859)) ([abe2174](https://github.com/sanity-io/ui/commit/abe217477850361e6218336f32220ff3310d8569))

## [3.0.3](https://github.com/sanity-io/ui/compare/v3.0.2...v3.0.3) (2025-07-29)

### Bug Fixes

- workaround rollup@4.46.0 regression ([#1852](https://github.com/sanity-io/ui/issues/1852)) ([07f9616](https://github.com/sanity-io/ui/commit/07f96167245d40d9f228227d4da91b64c917b2f7))

## [3.0.2](https://github.com/sanity-io/ui/compare/v3.0.1...v3.0.2) (2025-07-28)

### Bug Fixes

- **deps:** update dependency framer-motion to ^12.23.11 (main) ([#1845](https://github.com/sanity-io/ui/issues/1845)) ([943b6de](https://github.com/sanity-io/ui/commit/943b6deb2947e937615aeb12319082662247350b))

## [3.0.1](https://github.com/sanity-io/ui/compare/v3.0.0...v3.0.1) (2025-07-24)

### Bug Fixes

- **deps:** update dependency framer-motion to ^12.23.9 (main) ([#1797](https://github.com/sanity-io/ui/issues/1797)) ([889a0c4](https://github.com/sanity-io/ui/commit/889a0c4781efe80c57f0389fe06f8702a6e180e6))
- **deps:** update dependency use-effect-event to ^2.0.3 (main) ([#1798](https://github.com/sanity-io/ui/issues/1798)) ([6d66bf3](https://github.com/sanity-io/ui/commit/6d66bf3762c96134ab8101b9944084671744edab))

## [3.0.0](https://github.com/sanity-io/ui/compare/v2.16.7...v3.0.0) (2025-07-24)

### ⚠ BREAKING CHANGES

- refractor is now 5.0.0 and react-refractor is now 4.0.0

### Bug Fixes

- upgrade refractor to 5.0.0 and react-refractor to 4.0.0 ([#1780](https://github.com/sanity-io/ui/issues/1780)) ([3f33e89](https://github.com/sanity-io/ui/commit/3f33e89cf6e9e601ae65b534faf8a586b5475556))

## [2.16.7](https://github.com/sanity-io/ui/compare/v2.16.6...v2.16.7) (2025-07-11)

### Bug Fixes

- **deps:** update dependency @floating-ui/react-dom to ^2.1.4 ([#1755](https://github.com/sanity-io/ui/issues/1755)) ([5e08539](https://github.com/sanity-io/ui/commit/5e08539f1d3f959d048c57a5a6a905b5cea23341))

## [2.16.6](https://github.com/sanity-io/ui/compare/v2.16.5...v2.16.6) (2025-07-11)

### Bug Fixes

- **deps:** update dependency framer-motion to ^12.23.3 ([#1718](https://github.com/sanity-io/ui/issues/1718)) ([7004095](https://github.com/sanity-io/ui/commit/70040952373bba49cc4682c4209e40b0ff79f777))

## [2.16.5](https://github.com/sanity-io/ui/compare/v2.16.4...v2.16.5) (2025-07-11)

### Bug Fixes

- **deps:** update dependency @sanity/icons to ^3.7.4 ([#1756](https://github.com/sanity-io/ui/issues/1756)) ([3049843](https://github.com/sanity-io/ui/commit/3049843368dd35845ab5e02895576b6617e51782))

## [2.16.4](https://github.com/sanity-io/ui/compare/v2.16.3...v2.16.4) (2025-07-09)

### Bug Fixes

- **deps:** update dependency use-effect-event to ^2.0.2 ([#1757](https://github.com/sanity-io/ui/issues/1757)) ([91f9969](https://github.com/sanity-io/ui/commit/91f9969c5408ed82bd4bf37c70320bd6166f00e4))

## [2.16.3](https://github.com/sanity-io/ui/compare/v2.16.2...v2.16.3) (2025-07-09)

### Bug Fixes

- **deps:** update React Compiler dependencies 🤖 ✨ ([#1748](https://github.com/sanity-io/ui/issues/1748)) ([e7b5a60](https://github.com/sanity-io/ui/commit/e7b5a603f43dce0fd7a6781b23b639998981293c))

## [2.16.2](https://github.com/sanity-io/ui/compare/v2.16.1...v2.16.2) (2025-06-18)

### Bug Fixes

- **deps:** update dependency @floating-ui/react-dom to ^2.1.3 ([#1734](https://github.com/sanity-io/ui/issues/1734)) ([efcd398](https://github.com/sanity-io/ui/commit/efcd398f0dd56b769f63375c769b33916b6cecba))
- **deps:** update dependency use-effect-event to v2 ([#1739](https://github.com/sanity-io/ui/issues/1739)) ([0d1d855](https://github.com/sanity-io/ui/commit/0d1d855c49d559f5d06d1a0fb7987cfda9fa7745))

## [2.16.1](https://github.com/sanity-io/ui/compare/v2.16.0...v2.16.1) (2025-06-18)

### Bug Fixes

- **deps:** update React Compiler dependencies 🤖 ✨ ([#1740](https://github.com/sanity-io/ui/issues/1740)) ([48f5d15](https://github.com/sanity-io/ui/commit/48f5d15ea6d98c924fbb853658c7f52abe7cfd1d))

## [2.16.0](https://github.com/sanity-io/ui/compare/v2.15.18...v2.16.0) (2025-06-17)

### Features

- allow popover to use auto placement strategy ([#1741](https://github.com/sanity-io/ui/issues/1741)) ([b26b453](https://github.com/sanity-io/ui/commit/b26b453d0431b5dd088592586422eadaeee54776))

## [2.15.18](https://github.com/sanity-io/ui/compare/v2.15.17...v2.15.18) (2025-05-20)

### Bug Fixes

- **deps:** update React Compiler dependencies 🤖 ✨ ([#1726](https://github.com/sanity-io/ui/issues/1726)) ([1959807](https://github.com/sanity-io/ui/commit/195980712013d3f5b1d8ff35e8af458bf90fe5af))

## [2.15.17](https://github.com/sanity-io/ui/compare/v2.15.16...v2.15.17) (2025-05-07)

### Bug Fixes

- lighten tab hover and selected colors in dark mode ([#1717](https://github.com/sanity-io/ui/issues/1717)) ([917c5c3](https://github.com/sanity-io/ui/commit/917c5c3dd6b0f87c3d87faae213653aa1036ed67))

## [2.15.16](https://github.com/sanity-io/ui/compare/v2.15.15...v2.15.16) (2025-05-06)

### Bug Fixes

- **deps:** update dependency framer-motion to ^12.9.7 ([#1716](https://github.com/sanity-io/ui/issues/1716)) ([6962db8](https://github.com/sanity-io/ui/commit/6962db87ecfffa42c65d5c542f770b75e9330ead))

## [2.15.15](https://github.com/sanity-io/ui/compare/v2.15.14...v2.15.15) (2025-05-06)

### Bug Fixes

- **deps:** upgrade to react compiler RC ([#1711](https://github.com/sanity-io/ui/issues/1711)) ([5a83fcb](https://github.com/sanity-io/ui/commit/5a83fcbacdec0f4332121cff2d1a009bc289f0b9))

## [2.15.14](https://github.com/sanity-io/ui/compare/v2.15.13...v2.15.14) (2025-04-30)

### Bug Fixes

- **deps:** update dependency framer-motion to ^12.9.2 ([#1708](https://github.com/sanity-io/ui/issues/1708)) ([95d28d9](https://github.com/sanity-io/ui/commit/95d28d9527895ad71b9faa814995ed8f9c26c948))

## [2.15.13](https://github.com/sanity-io/ui/compare/v2.15.12...v2.15.13) (2025-04-09)

### Bug Fixes

- **deps:** update React Compiler dependencies 🤖 ✨ ([#1697](https://github.com/sanity-io/ui/issues/1697)) ([a463be5](https://github.com/sanity-io/ui/commit/a463be56a26fbf0a9d50ae64011c3f3e9cc45082))

## [2.15.12](https://github.com/sanity-io/ui/compare/v2.15.11...v2.15.12) (2025-04-01)

### Bug Fixes

- **deps:** update dependency framer-motion to ^12.6.3 ([#1686](https://github.com/sanity-io/ui/issues/1686)) ([e9fa96a](https://github.com/sanity-io/ui/commit/e9fa96a0a1c3ace459ef9db6a2754cf20298ebfa))

## [2.15.11](https://github.com/sanity-io/ui/compare/v2.15.10...v2.15.11) (2025-04-01)

### Bug Fixes

- consistent delayed tooltip group behavior ([#1683](https://github.com/sanity-io/ui/issues/1683)) ([0059251](https://github.com/sanity-io/ui/commit/00592519248f452f83dc49f269123cc7e2819ebc))

## [2.15.10](https://github.com/sanity-io/ui/compare/v2.15.9...v2.15.10) (2025-03-31)

### Bug Fixes

- **deps:** update dependency framer-motion to ^12.6.2 ([#1679](https://github.com/sanity-io/ui/issues/1679)) ([5f9f39f](https://github.com/sanity-io/ui/commit/5f9f39fda3fbb28efc305a431ea58d444af9ad8c))

## [2.15.9](https://github.com/sanity-io/ui/compare/v2.15.8...v2.15.9) (2025-03-31)

### Bug Fixes

- **deps:** update React Compiler dependencies 🤖 ✨ ([#1681](https://github.com/sanity-io/ui/issues/1681)) ([a41a9e7](https://github.com/sanity-io/ui/commit/a41a9e790985205cdbba9ea5bb209259e05429ff))

## [2.15.8](https://github.com/sanity-io/ui/compare/v2.15.7...v2.15.8) (2025-03-24)

### Bug Fixes

- **deps:** update React Compiler dependencies 🤖 ✨ ([#1666](https://github.com/sanity-io/ui/issues/1666)) ([0fbc359](https://github.com/sanity-io/ui/commit/0fbc3597d952eadfb75cb9ce0396c5eae9bfcf99))

## [2.15.7](https://github.com/sanity-io/ui/compare/v2.15.6...v2.15.7) (2025-03-17)

### Bug Fixes

- **deps:** update React Compiler dependencies 🤖 ✨ ([#1656](https://github.com/sanity-io/ui/issues/1656)) ([c081f3a](https://github.com/sanity-io/ui/commit/c081f3ad321135ed0c661185a37623248e7f7fb7))

## [2.15.6](https://github.com/sanity-io/ui/compare/v2.15.5...v2.15.6) (2025-03-12)

### Bug Fixes

- **deps:** update dependency framer-motion to ^12.5.0 ([#1652](https://github.com/sanity-io/ui/issues/1652)) ([533d782](https://github.com/sanity-io/ui/commit/533d782262f652c6c792858f60e07d28f773e984))

## [2.15.5](https://github.com/sanity-io/ui/compare/v2.15.4...v2.15.5) (2025-03-11)

### Bug Fixes

- **deps:** downgrade `react-compiler-runtime` ([0ec56b5](https://github.com/sanity-io/ui/commit/0ec56b5a091415cdfe45dfcdb64d6e421ecf2bfb))

## [2.15.4](https://github.com/sanity-io/ui/compare/v2.15.3...v2.15.4) (2025-03-10)

### Bug Fixes

- **deps:** update React Compiler dependencies 🤖 ✨ ([#1645](https://github.com/sanity-io/ui/issues/1645)) ([5223d5a](https://github.com/sanity-io/ui/commit/5223d5a775f66c3d376bfde4c10aff8b3a576a04))

## [2.15.3](https://github.com/sanity-io/ui/compare/v2.15.2...v2.15.3) (2025-03-10)

### Bug Fixes

- remove `legacyExports` ([#1560](https://github.com/sanity-io/ui/issues/1560)) ([8dc5491](https://github.com/sanity-io/ui/commit/8dc549145bfad45cdec5eff12ace1d340b3cf0ef))

## [2.15.2](https://github.com/sanity-io/ui/compare/v2.15.1...v2.15.2) (2025-03-04)

### Bug Fixes

- **deps:** update dependency framer-motion to ^12.4.10 ([#1641](https://github.com/sanity-io/ui/issues/1641)) ([7391432](https://github.com/sanity-io/ui/commit/73914320c966ebecf9ddf48eed94e495d3bb42a2))

## [2.15.1](https://github.com/sanity-io/ui/compare/v2.15.0...v2.15.1) (2025-03-03)

### Bug Fixes

- **deps:** update dependency framer-motion to ^12.4.9 ([#1640](https://github.com/sanity-io/ui/issues/1640)) ([360599c](https://github.com/sanity-io/ui/commit/360599c088f9d60d4baec3968390993f81a9c85d))

## [2.15.0](https://github.com/sanity-io/ui/compare/v2.14.5...v2.15.0) (2025-03-03)

### Features

- improve toast, popover, and tooltip motion ([#1633](https://github.com/sanity-io/ui/issues/1633)) ([7d0139c](https://github.com/sanity-io/ui/commit/7d0139c399865cefe849154cee41429da15443cc))

## [2.14.5](https://github.com/sanity-io/ui/compare/v2.14.4...v2.14.5) (2025-03-03)

### Bug Fixes

- **deps:** update React Compiler dependencies 🤖 ✨ ([#1636](https://github.com/sanity-io/ui/issues/1636)) ([296a021](https://github.com/sanity-io/ui/commit/296a0217ce1b4d10ba8c15da2200d1fd104aabc4))

## [2.14.4](https://github.com/sanity-io/ui/compare/v2.14.3...v2.14.4) (2025-02-28)

### Bug Fixes

- **deps:** update dependency @sanity/icons to ^3.7.0 ([#1632](https://github.com/sanity-io/ui/issues/1632)) ([d2dfe8e](https://github.com/sanity-io/ui/commit/d2dfe8ecedd6fe3ec2f7e166db8bdadd9d8dcb28))

## [2.14.3](https://github.com/sanity-io/ui/compare/v2.14.2...v2.14.3) (2025-02-24)

### Bug Fixes

- **deps:** update dependency framer-motion to ^12.4.7 ([#1623](https://github.com/sanity-io/ui/issues/1623)) ([40e8b13](https://github.com/sanity-io/ui/commit/40e8b1321926d5929d35b65f2dda2904de31352f))

## [2.14.2](https://github.com/sanity-io/ui/compare/v2.14.1...v2.14.2) (2025-02-24)

### Bug Fixes

- **deps:** update React Compiler dependencies 🤖 ✨ ([#1625](https://github.com/sanity-io/ui/issues/1625)) ([e5f4f90](https://github.com/sanity-io/ui/commit/e5f4f90d0f131d307799931f99823724caf0b0ee))

## [2.14.1](https://github.com/sanity-io/ui/compare/v2.14.0...v2.14.1) (2025-02-21)

### Bug Fixes

- allow passing ReactNode to Code ([#1620](https://github.com/sanity-io/ui/issues/1620)) ([c12c720](https://github.com/sanity-io/ui/commit/c12c72034c6351fb18510115e1646a65d6f48249))

## [2.14.0](https://github.com/sanity-io/ui/compare/v2.13.5...v2.14.0) (2025-02-19)

### Features

- optional support for pointer-blocking popovers ([1fb1cb4](https://github.com/sanity-io/ui/commit/1fb1cb43ae7fdf8d036d4209420edc3a81ac834c))

## [2.13.5](https://github.com/sanity-io/ui/compare/v2.13.4...v2.13.5) (2025-02-18)

### Bug Fixes

- use linear timing for toast duration bars ([#1616](https://github.com/sanity-io/ui/issues/1616)) ([1c6f506](https://github.com/sanity-io/ui/commit/1c6f5064206c830e55a66d98f42698269e6b9974))

## [2.13.4](https://github.com/sanity-io/ui/compare/v2.13.3...v2.13.4) (2025-02-17)

### Bug Fixes

- handle framer motion keyframes error ([#1615](https://github.com/sanity-io/ui/issues/1615)) ([1312c65](https://github.com/sanity-io/ui/commit/1312c653e6957c4686d886195da1a2c60901b858))

## [2.13.3](https://github.com/sanity-io/ui/compare/v2.13.2...v2.13.3) (2025-02-17)

### Bug Fixes

- **deps:** update dependency @sanity/icons to ^3.6.0 ([#1612](https://github.com/sanity-io/ui/issues/1612)) ([a1e16c7](https://github.com/sanity-io/ui/commit/a1e16c78a47ab1ab33b207cb78dcd1643f237624))

## [2.13.2](https://github.com/sanity-io/ui/compare/v2.13.1...v2.13.2) (2025-02-17)

### Bug Fixes

- **deps:** update React Compiler dependencies 🤖 ✨ ([#1605](https://github.com/sanity-io/ui/issues/1605)) ([5ad7e6a](https://github.com/sanity-io/ui/commit/5ad7e6ac01ff2881503b703cbf44c998960b051d))

## [2.13.1](https://github.com/sanity-io/ui/compare/v2.13.0...v2.13.1) (2025-02-15)

### Bug Fixes

- pin framer-motion ([#1604](https://github.com/sanity-io/ui/issues/1604)) ([72f75c3](https://github.com/sanity-io/ui/commit/72f75c302908542d9eeabcb7f02013b65095178b))

## [2.13.0](https://github.com/sanity-io/ui/compare/v2.12.4...v2.13.0) (2025-02-13)

### Features

- **button:** add `textWeight` property ([d5a9672](https://github.com/sanity-io/ui/commit/d5a9672e2bf529537e68285e1e1bdc348cadb8a8))

## [2.12.4](https://github.com/sanity-io/ui/compare/v2.12.3...v2.12.4) (2025-02-13)

### Bug Fixes

- **deps:** update dependency framer-motion to ^12.4.2 ([#1602](https://github.com/sanity-io/ui/issues/1602)) ([a3f7738](https://github.com/sanity-io/ui/commit/a3f773851f40eb41c611bb0178010d50f5058576))

## [2.12.3](https://github.com/sanity-io/ui/compare/v2.12.2...v2.12.3) (2025-02-10)

### Bug Fixes

- **deps:** update React Compiler dependencies 🤖 ✨ ([#1595](https://github.com/sanity-io/ui/issues/1595)) ([e2ea093](https://github.com/sanity-io/ui/commit/e2ea0930a46ee25738c87138692ad49ee708750d))

## [2.12.2](https://github.com/sanity-io/ui/compare/v2.12.1...v2.12.2) (2025-02-07)

### Bug Fixes

- **theme:** "upgrade" v2 colors to v2.9 format ([#1479](https://github.com/sanity-io/ui/issues/1479)) ([6211de7](https://github.com/sanity-io/ui/commit/6211de701291719b90c65df5a8f5de680d951878))

## [2.12.1](https://github.com/sanity-io/ui/compare/v2.12.0...v2.12.1) (2025-02-07)

### Bug Fixes

- **deps:** update dependency framer-motion to ^12.4.1 ([#1594](https://github.com/sanity-io/ui/issues/1594)) ([9c9c137](https://github.com/sanity-io/ui/commit/9c9c137f87e1d08fdf77007664b2c87eaed5fd1f))

## [2.12.0](https://github.com/sanity-io/ui/compare/v2.11.10...v2.12.0) (2025-02-07)

### Features

- add internal export for visual editing ([b766674](https://github.com/sanity-io/ui/commit/b766674446b06f4315e6a3544f1720a0f394850f))

### Bug Fixes

- lazy load refractor ([783942a](https://github.com/sanity-io/ui/commit/783942ab82e732a4e258e0d35dff44d0e5d16ca1))

## [2.11.10](https://github.com/sanity-io/ui/compare/v2.11.9...v2.11.10) (2025-02-07)

### Bug Fixes

- **deps:** update dependency framer-motion to ^12.4.0 ([#1589](https://github.com/sanity-io/ui/issues/1589)) ([bf34f35](https://github.com/sanity-io/ui/commit/bf34f3539163e241f2ec2c45bf619586a751f8fc))

## [2.11.9](https://github.com/sanity-io/ui/compare/v2.11.8...v2.11.9) (2025-02-06)

### Bug Fixes

- **deps:** update dependency framer-motion to ^12.2.0 ([#1586](https://github.com/sanity-io/ui/issues/1586)) ([4428d1e](https://github.com/sanity-io/ui/commit/4428d1e285ce8ed3728502a3ce0cf7132cc4a290))

## [2.11.8](https://github.com/sanity-io/ui/compare/v2.11.7...v2.11.8) (2025-02-04)

### Bug Fixes

- **deps:** update React Compiler dependencies 🤖 ✨ ([#1581](https://github.com/sanity-io/ui/issues/1581)) ([f4e7a15](https://github.com/sanity-io/ui/commit/f4e7a15ceb4b0a38a674433d6c73b0484c4f400e))

## [2.11.7](https://github.com/sanity-io/ui/compare/v2.11.6...v2.11.7) (2025-01-28)

### Bug Fixes

- **deps:** update dependency framer-motion to v12 ([#1565](https://github.com/sanity-io/ui/issues/1565)) ([9c5fb78](https://github.com/sanity-io/ui/commit/9c5fb787e4bd3d3b5c791a3bb6aaf55843c2545f))
- remove `element.ref` warning ([#1580](https://github.com/sanity-io/ui/issues/1580)) ([09858e0](https://github.com/sanity-io/ui/commit/09858e063901f60c29b09b455d3265ff5afa8544))

## [2.11.6](https://github.com/sanity-io/ui/compare/v2.11.5...v2.11.6) (2025-01-27)

### Bug Fixes

- **deps:** update React Compiler dependencies 🤖 ✨ ([#1563](https://github.com/sanity-io/ui/issues/1563)) ([8fe1bb6](https://github.com/sanity-io/ui/commit/8fe1bb6983e27848e0b8f04011c4dccb60b858e0))

## [2.11.5](https://github.com/sanity-io/ui/compare/v2.11.4...v2.11.5) (2025-01-27)

### Bug Fixes

- **deps:** update dependency framer-motion to ^11.18.2 ([#1564](https://github.com/sanity-io/ui/issues/1564)) ([02fcda6](https://github.com/sanity-io/ui/commit/02fcda6c541ade347e27a64fa001942075eb8f20))

## [2.11.4](https://github.com/sanity-io/ui/compare/v2.11.3...v2.11.4) (2025-01-20)

### Bug Fixes

- **deps:** update dependency framer-motion to ^11.16.4 ([#1558](https://github.com/sanity-io/ui/issues/1558)) ([8c69ed3](https://github.com/sanity-io/ui/commit/8c69ed32950cd1bb2d733c011fc3a81bcf125035))

## [2.11.3](https://github.com/sanity-io/ui/compare/v2.11.2...v2.11.3) (2025-01-20)

### Bug Fixes

- **deps:** update React Compiler dependencies 🤖 ✨ ([#1562](https://github.com/sanity-io/ui/issues/1562)) ([3454018](https://github.com/sanity-io/ui/commit/345401808e30b5e2e1ff27ad3c8ddc3c7c0b0580))

## [2.11.2](https://github.com/sanity-io/ui/compare/v2.11.1...v2.11.2) (2025-01-13)

### Bug Fixes

- **deps:** update React Compiler dependencies 🤖 ✨ ([#1561](https://github.com/sanity-io/ui/issues/1561)) ([073420f](https://github.com/sanity-io/ui/commit/073420fa83d0eddb138b7daeec606ac3467fdf6d))

## [2.11.1](https://github.com/sanity-io/ui/compare/v2.11.0...v2.11.1) (2025-01-07)

### Bug Fixes

- **deps:** update dependency framer-motion to ^11.16.0 ([#1553](https://github.com/sanity-io/ui/issues/1553)) ([a388818](https://github.com/sanity-io/ui/commit/a388818d36b56de687c4443a3f16c6e5ed2cb9c1))
- refactor `ReactElement` to `JSX.Element` types ([#1555](https://github.com/sanity-io/ui/issues/1555)) ([a2317c5](https://github.com/sanity-io/ui/commit/a2317c59173a20b7b1e5aadf08d1e71c3f460200))

## [2.11.0](https://github.com/sanity-io/ui/compare/v2.10.18...v2.11.0) (2025-01-06)

### Features

- **menu:** allow passing props to menu group child menu ([#1454](https://github.com/sanity-io/ui/issues/1454)) ([3b884e2](https://github.com/sanity-io/ui/commit/3b884e2fe37a8ca6d0fb0d97716778f766c16cc0))

### Bug Fixes

- **deps:** update React Compiler dependencies 🤖 ✨ ([#1545](https://github.com/sanity-io/ui/issues/1545)) ([e0ef70b](https://github.com/sanity-io/ui/commit/e0ef70b14781f2cec3960b333c94785c2855bbe9))

## [2.10.18](https://github.com/sanity-io/ui/compare/v2.10.17...v2.10.18) (2025-01-04)

### Bug Fixes

- minify `styled-components` css ([#1544](https://github.com/sanity-io/ui/issues/1544)) ([67262ec](https://github.com/sanity-io/ui/commit/67262ec1f8608ce4a82c4e4112279586304ccaf8))

## [2.10.17](https://github.com/sanity-io/ui/compare/v2.10.16...v2.10.17) (2025-01-03)

### Bug Fixes

- **typings:** use `React.JSX` namespace ([#1543](https://github.com/sanity-io/ui/issues/1543)) ([f42b6ab](https://github.com/sanity-io/ui/commit/f42b6ab05bf038a771ca0ec4e8a2c9a666c939a8))

## [2.10.16](https://github.com/sanity-io/ui/compare/v2.10.15...v2.10.16) (2025-01-03)

### Bug Fixes

- **deps:** update dependency @sanity/icons to ^3.5.7 ([#1539](https://github.com/sanity-io/ui/issues/1539)) ([3c3f8bb](https://github.com/sanity-io/ui/commit/3c3f8bb11887ec06616721e9a56fdf66a48a8fe5))
- omit `popover` html attribute ([98c43b1](https://github.com/sanity-io/ui/commit/98c43b1ee9d5f8330786b20cd5fcda125747c509))

## [2.10.15](https://github.com/sanity-io/ui/compare/v2.10.14...v2.10.15) (2025-01-03)

### Bug Fixes

- omit `popover` html attribute ([4f1895e](https://github.com/sanity-io/ui/commit/4f1895e80208a89de0dd85df0ad3761ae3d1e035))

## [2.10.14](https://github.com/sanity-io/ui/compare/v2.10.13...v2.10.14) (2024-12-31)

### Bug Fixes

- **deps:** update dependency @sanity/icons to ^3.5.6 ([#1532](https://github.com/sanity-io/ui/issues/1532)) ([7e297ce](https://github.com/sanity-io/ui/commit/7e297ceced28ce8c0b8fb0e757cf006eae91fdef))

## [2.10.13](https://github.com/sanity-io/ui/compare/v2.10.12...v2.10.13) (2024-12-31)

### Bug Fixes

- **deps:** update React Compiler dependencies 🤖 ✨ ([#1530](https://github.com/sanity-io/ui/issues/1530)) ([28fbff2](https://github.com/sanity-io/ui/commit/28fbff2cee13d5746fe2f868930f84fe966f24e1))

## [2.10.12](https://github.com/sanity-io/ui/compare/v2.10.11...v2.10.12) (2024-12-19)

### Bug Fixes

- **deps:** update dependency @sanity/icons to ^3.5.5 ([#1527](https://github.com/sanity-io/ui/issues/1527)) ([6a98702](https://github.com/sanity-io/ui/commit/6a98702ede9417610048716050f9e7ac58b8ca7a))

## [2.10.11](https://github.com/sanity-io/ui/compare/v2.10.10...v2.10.11) (2024-12-16)

### Bug Fixes

- **deps:** update dependency @sanity/icons to ^3.5.3 ([#1523](https://github.com/sanity-io/ui/issues/1523)) ([d223f83](https://github.com/sanity-io/ui/commit/d223f839b66c7f27f2e4403375195627245d79d7))
- **deps:** update dependency framer-motion to ^11.15.0 ([#1516](https://github.com/sanity-io/ui/issues/1516)) ([fd2588b](https://github.com/sanity-io/ui/commit/fd2588bf4a96aec56c1bb1c63758b1a81c0a9624))

## [2.10.10](https://github.com/sanity-io/ui/compare/v2.10.9...v2.10.10) (2024-12-16)

### Bug Fixes

- **deps:** update React Compiler dependencies 🤖 ✨ ([#1521](https://github.com/sanity-io/ui/issues/1521)) ([8b6cb79](https://github.com/sanity-io/ui/commit/8b6cb79a9d575465a4fe2014be33233253e7242a))

## [2.10.9](https://github.com/sanity-io/ui/compare/v2.10.8...v2.10.9) (2024-12-11)

### Bug Fixes

- **menu-item:** allow setting `role` attribute ([#1520](https://github.com/sanity-io/ui/issues/1520)) ([e4bb2e4](https://github.com/sanity-io/ui/commit/e4bb2e4d82c8fb2fb4ffa9dc3145eb09fc5cb4fc))

## [2.10.8](https://github.com/sanity-io/ui/compare/v2.10.7...v2.10.8) (2024-12-10)

### Bug Fixes

- **types:** Addition of `search` to `TextInputType` ([#1518](https://github.com/sanity-io/ui/issues/1518)) ([872c36b](https://github.com/sanity-io/ui/commit/872c36b2e29a59f80add337e848bbeb988488318))

## [2.10.7](https://github.com/sanity-io/ui/compare/v2.10.6...v2.10.7) (2024-12-10)

### Bug Fixes

- **deps:** update dependency framer-motion to ^11.13.5 ([19e049e](https://github.com/sanity-io/ui/commit/19e049e355f8b37a0bef734204cf62fd968bf537))
- ensure `referenceElement` don't flash in the wrong position on mount ([c95c1c0](https://github.com/sanity-io/ui/commit/c95c1c014a311747286491781db0bd630f43d63b))

## [2.10.6](https://github.com/sanity-io/ui/compare/v2.10.5...v2.10.6) (2024-12-10)

### Bug Fixes

- allow using `useGlobalKeyDown` without `useCallback` ([263c0a6](https://github.com/sanity-io/ui/commit/263c0a6bbf05a06c4110ed2801ff91105fdea216))

## [2.10.5](https://github.com/sanity-io/ui/compare/v2.10.4...v2.10.5) (2024-12-09)

### Bug Fixes

- **deps:** update dependency framer-motion to ^11.13.3 ([#1484](https://github.com/sanity-io/ui/issues/1484)) ([5126fac](https://github.com/sanity-io/ui/commit/5126facab799522b0db3975a52476d92e61fb609))

## [2.10.4](https://github.com/sanity-io/ui/compare/v2.10.3...v2.10.4) (2024-12-09)

### Bug Fixes

- **deps:** update dependency @sanity/icons to ^3.5.2 ([#1514](https://github.com/sanity-io/ui/issues/1514)) ([e2ea20b](https://github.com/sanity-io/ui/commit/e2ea20b3e246225f6cb3f8e6e7dee0c88291da45))

## [2.10.3](https://github.com/sanity-io/ui/compare/v2.10.2...v2.10.3) (2024-12-09)

### Bug Fixes

- use `motion.create` instead of `motion()` ([#1511](https://github.com/sanity-io/ui/issues/1511)) ([c018961](https://github.com/sanity-io/ui/commit/c0189610d0550b71fda645598be256887c886179))

## [2.10.2](https://github.com/sanity-io/ui/compare/v2.10.1...v2.10.2) (2024-12-09)

### Bug Fixes

- **deps:** update React Compiler dependencies 🤖 ✨ ([#1510](https://github.com/sanity-io/ui/issues/1510)) ([29fd527](https://github.com/sanity-io/ui/commit/29fd5279a0d7345f34ab2a42ec80c85630b1b40d))

## [2.10.1](https://github.com/sanity-io/ui/compare/v2.10.0...v2.10.1) (2024-12-06)

### Bug Fixes

- **deps:** update dependency @sanity/icons to ^3.5.0 ([#1503](https://github.com/sanity-io/ui/issues/1503)) ([fb1bf60](https://github.com/sanity-io/ui/commit/fb1bf60a18085b28193c9a65dbc8550b6b3b57b7))

## [2.10.0](https://github.com/sanity-io/ui/compare/v2.9.1...v2.10.0) (2024-12-06)

### Features

- support react 19 ([#1497](https://github.com/sanity-io/ui/issues/1497)) ([0c62d37](https://github.com/sanity-io/ui/commit/0c62d371f496754cedb65f02636f9dd86ebf98d9))

## [2.9.1](https://github.com/sanity-io/ui/compare/v2.9.0...v2.9.1) (2024-12-04)

### Bug Fixes

- **card:** guard when picking new nested theme properties ([963f09d](https://github.com/sanity-io/ui/commit/963f09d4e03595219ddf72894d76d391fc965835))

## [2.9.0](https://github.com/sanity-io/ui/compare/v2.8.26...v2.9.0) (2024-11-29)

### Features

- support `neutral` and `suggest` tones ([18c08b8](https://github.com/sanity-io/ui/commit/18c08b88499db41302b596fab2853f13cc7d2905))
- **theme:** add new tones ([fabe61c](https://github.com/sanity-io/ui/commit/fabe61c9a94f0442da8faf047c37ea0fba99ccec))

### Bug Fixes

- **figma:** support new color tones ([31d8c48](https://github.com/sanity-io/ui/commit/31d8c4878c4d6f674c6975e3966ecf15a18c2c2a))
- **theme:** adjust color tokens ([d8b3181](https://github.com/sanity-io/ui/commit/d8b3181b90dfed1e1886de18001c07bb29ea56fc))
- **theme:** generate tones based on constants ([7252249](https://github.com/sanity-io/ui/commit/72522498824530e7915c4dfac1115dc949f9a739))
- **theme:** propagate hue based on tone setting ([c11dc3d](https://github.com/sanity-io/ui/commit/c11dc3d0a4c09763e0fd5cc1e7f0839824d6b172))
- **theme:** use legacy types correctly ([79510fe](https://github.com/sanity-io/ui/commit/79510fe4a1f657a2ceb4475e5fbd9a0e945f77f1))
- **toast:** use `neutral` tone for `info` status ([cb56633](https://github.com/sanity-io/ui/commit/cb56633f31ff076078b7ed4179e96428cbf51a1b))

## [2.8.26](https://github.com/sanity-io/ui/compare/v2.8.25...v2.8.26) (2024-11-28)

### Bug Fixes

- **popover:** render the child when a reference element is provided ([2c1bf33](https://github.com/sanity-io/ui/commit/2c1bf33751cfec782b20da6c5c3f51d166ebea0e))

## [2.8.25](https://github.com/sanity-io/ui/compare/v2.8.24...v2.8.25) (2024-11-25)

### Bug Fixes

- **deps:** update React Compiler dependencies 🤖 ✨ ([#1475](https://github.com/sanity-io/ui/issues/1475)) ([bad36fb](https://github.com/sanity-io/ui/commit/bad36fb63238d22a1fea121b13285c172754dad3))

## [2.8.24](https://github.com/sanity-io/ui/compare/v2.8.23...v2.8.24) (2024-11-18)

### Bug Fixes

- **deps:** update React Compiler dependencies 🤖 ✨ ([#1474](https://github.com/sanity-io/ui/issues/1474)) ([52ce554](https://github.com/sanity-io/ui/commit/52ce554fd0ebf7b1a0a035308f6d7c5d1b507018))

## [2.8.23](https://github.com/sanity-io/ui/compare/v2.8.22...v2.8.23) (2024-11-11)

### Bug Fixes

- **deps:** update React Compiler dependencies 🤖 ✨ ([#1468](https://github.com/sanity-io/ui/issues/1468)) ([2830b8b](https://github.com/sanity-io/ui/commit/2830b8be76cf8fa32ce0216062ab053fc1c02218))

## [2.8.22](https://github.com/sanity-io/ui/compare/v2.8.21...v2.8.22) (2024-11-08)

### Bug Fixes

- **performance:** revert auto memoize `Autocomplete` ([#1466](https://github.com/sanity-io/ui/issues/1466)) ([ecbf19f](https://github.com/sanity-io/ui/commit/ecbf19fd724be935709fdf81ef516481d705bef5)), closes [#1464](https://github.com/sanity-io/ui/issues/1464)

## [2.8.21](https://github.com/sanity-io/ui/compare/v2.8.20...v2.8.21) (2024-11-07)

### Bug Fixes

- **performance:** auto memoize `Autocomplete` ([#1464](https://github.com/sanity-io/ui/issues/1464)) ([9493837](https://github.com/sanity-io/ui/commit/949383786a09a49e70818708b3d09d2d04ad05ce))
- **performance:** auto memoize `AvatarStack` ([#1462](https://github.com/sanity-io/ui/issues/1462)) ([0ae47eb](https://github.com/sanity-io/ui/commit/0ae47eb1c8d9091318b81f399f0695250332ee7c))
- **performance:** auto memoize `ElementQuery` ([#1461](https://github.com/sanity-io/ui/issues/1461)) ([69a85b7](https://github.com/sanity-io/ui/commit/69a85b7989a39da15b8fa1edbeb90d37b53522b7))
- **performance:** auto memoize `LayerProvider` ([#1460](https://github.com/sanity-io/ui/issues/1460)) ([4963838](https://github.com/sanity-io/ui/commit/4963838001a4c2dad67729dcfeaee42a54feafea))
- **performance:** auto memoize `MenuButton` ([#1459](https://github.com/sanity-io/ui/issues/1459)) ([098d859](https://github.com/sanity-io/ui/commit/098d859a1db1017d65986cf08067e8f592b41801))
- **performance:** auto memoize `ToastProvider` ([#1463](https://github.com/sanity-io/ui/issues/1463)) ([4f9aebf](https://github.com/sanity-io/ui/commit/4f9aebf35cce5527f29ac7b209c9cd1e9669c275))
- **performance:** auto memoize `useArrayProp` ([#1465](https://github.com/sanity-io/ui/issues/1465)) ([ce5d407](https://github.com/sanity-io/ui/commit/ce5d407cd0db3a0c5e685d3a6859bb20a3af3709))

## [2.8.20](https://github.com/sanity-io/ui/compare/v2.8.19...v2.8.20) (2024-11-07)

### Bug Fixes

- **deps:** update React Compiler dependencies 🤖 ✨ ([#1455](https://github.com/sanity-io/ui/issues/1455)) ([5289a5b](https://github.com/sanity-io/ui/commit/5289a5bc2a1c3f524a14e42da0541681964d0a08))

## [2.8.19](https://github.com/sanity-io/ui/compare/v2.8.18...v2.8.19) (2024-11-04)

### Bug Fixes

- **deps:** update dependency react-compiler-runtime to v19.0.0-beta-9ee70a1-20241017 ([#1453](https://github.com/sanity-io/ui/issues/1453)) ([d84a82f](https://github.com/sanity-io/ui/commit/d84a82fd1cdb02d6b58717d9ae92927ee3617d8d))

## [2.8.18](https://github.com/sanity-io/ui/compare/v2.8.17...v2.8.18) (2024-11-01)

### Bug Fixes

- expand react compiler to dialog, menu, theme provider ([#1448](https://github.com/sanity-io/ui/issues/1448)) ([05748bd](https://github.com/sanity-io/ui/commit/05748bddc3e95fe145bb932959d2c7f917139246))
- **performance:** auto memoize `TabList` ([#1449](https://github.com/sanity-io/ui/issues/1449)) ([3713c2e](https://github.com/sanity-io/ui/commit/3713c2e3e157ba4d214dd5a437a90f9ebeb080f5))

## [2.8.17](https://github.com/sanity-io/ui/compare/v2.8.16...v2.8.17) (2024-10-31)

### Bug Fixes

- add react 19 to peer dep range ([#1447](https://github.com/sanity-io/ui/issues/1447)) ([b096f32](https://github.com/sanity-io/ui/commit/b096f3202bbe37fc1e3d78de028e7e8b91fc052d))

## [2.8.16](https://github.com/sanity-io/ui/compare/v2.8.15...v2.8.16) (2024-10-31)

### Bug Fixes

- **deps:** move `react-compiler-runtime` to regular deps ([#1446](https://github.com/sanity-io/ui/issues/1446)) ([8379b57](https://github.com/sanity-io/ui/commit/8379b57922b3db920565b988d7f9c5e2981beda4))

## [2.8.15](https://github.com/sanity-io/ui/compare/v2.8.14...v2.8.15) (2024-10-31)

### Bug Fixes

- optimise perf with react compiler ([#1444](https://github.com/sanity-io/ui/issues/1444)) ([26417b1](https://github.com/sanity-io/ui/commit/26417b1ed30a6461b3e1a05b20dd7ea1b16318aa))

## [2.8.14](https://github.com/sanity-io/ui/compare/v2.8.13...v2.8.14) (2024-10-31)

### Features

- **Input tokens:** Bump input border colors for increased contrast ([#1429](https://github.com/sanity-io/ui/issues/1429)) ([239be91](https://github.com/sanity-io/ui/commit/239be9108f608edd7e52d12ee3a06b4319c38c05))

### Bug Fixes

- **Dialog:** start alignment on dialog header ([#1440](https://github.com/sanity-io/ui/issues/1440)) ([2f6f95e](https://github.com/sanity-io/ui/commit/2f6f95ea36af3c0c8dccb338163c60059d8a25fc))

## [2.8.13](https://github.com/sanity-io/ui/compare/v2.8.12...v2.8.13) (2024-10-29)

### Bug Fixes

- remove `<ConditionalWrapper>` ([#1439](https://github.com/sanity-io/ui/issues/1439)) ([da5943d](https://github.com/sanity-io/ui/commit/da5943d2973c702207683d5a80f966eeeff7145a))

## [2.8.12](https://github.com/sanity-io/ui/compare/v2.8.11...v2.8.12) (2024-10-29)

### Bug Fixes

- **primitives:** button text ellipsis ([#1432](https://github.com/sanity-io/ui/issues/1432)) ([b8c16cc](https://github.com/sanity-io/ui/commit/b8c16cc6b9a441d7bf0ece5ab073da8dd4a06f9f))

## [2.8.11](https://github.com/sanity-io/ui/compare/v2.8.10...v2.8.11) (2024-10-29)

### Bug Fixes

- **deps:** update dependency @floating-ui/react-dom to ^2.1.2 ([#1431](https://github.com/sanity-io/ui/issues/1431)) ([084ae8b](https://github.com/sanity-io/ui/commit/084ae8b2e4f112f32665f8b4006b4a5dec814423))

## [2.8.10](https://github.com/sanity-io/ui/compare/v2.8.9...v2.8.10) (2024-10-22)

### Bug Fixes

- support React 19 ([#1430](https://github.com/sanity-io/ui/issues/1430)) ([697f701](https://github.com/sanity-io/ui/commit/697f701f3b29a9cb444cb6acac28ee2ef15cc703))

## [2.8.9](https://github.com/sanity-io/ui/compare/v2.8.8...v2.8.9) (2024-08-29)

### Bug Fixes

- **deps:** update dependency @sanity/icons to ^3.4.0 ([#1428](https://github.com/sanity-io/ui/issues/1428)) ([31409ee](https://github.com/sanity-io/ui/commit/31409eefa4a8cd68920c3f7c1adde99a0af90e49))

## [2.8.8](https://github.com/sanity-io/ui/compare/v2.8.7...v2.8.8) (2024-07-19)

### Bug Fixes

- **deps:** update dependency @sanity/icons to ^3.3.1 ([#1402](https://github.com/sanity-io/ui/issues/1402)) ([8614743](https://github.com/sanity-io/ui/commit/8614743ca5fb07e711fb66ceaddf578632aa3919))

## [2.8.7](https://github.com/sanity-io/ui/compare/v2.8.6...v2.8.7) (2024-07-19)

### Bug Fixes

- add `displayName` to all components to improve debugging ([#1401](https://github.com/sanity-io/ui/issues/1401)) ([1ab0c18](https://github.com/sanity-io/ui/commit/1ab0c18f851e1ca4d2b45fb45edc7e386858aff0))

## [2.8.6](https://github.com/sanity-io/ui/compare/v2.8.5...v2.8.6) (2024-07-18)

### Bug Fixes

- **MenuGroup:** reduce rerenders when opening groups ([#1399](https://github.com/sanity-io/ui/issues/1399)) ([9c982ea](https://github.com/sanity-io/ui/commit/9c982eaad50e7cf11dbecb20962c0f63fd4dd9ff))
- **menu:** refactor to `useClickOutsideEvent` ([#1397](https://github.com/sanity-io/ui/issues/1397)) ([b830db1](https://github.com/sanity-io/ui/commit/b830db1fd83fa58b8941b3bb3652fa4eca06ee4b))

## [2.8.5](https://github.com/sanity-io/ui/compare/v2.8.4...v2.8.5) (2024-07-18)

### Bug Fixes

- **useClickOutsideEvent:** implement `useDebugValue` to report enabled status ([#1398](https://github.com/sanity-io/ui/issues/1398)) ([67fe3de](https://github.com/sanity-io/ui/commit/67fe3def20b3a39ebdbbfac5c80a8b4e7a276b90))

## [2.8.4](https://github.com/sanity-io/ui/compare/v2.8.3...v2.8.4) (2024-07-18)

### Bug Fixes

- **dialog:** refactor to `useClickOutsideEvent` ([#1396](https://github.com/sanity-io/ui/issues/1396)) ([375d83e](https://github.com/sanity-io/ui/commit/375d83e98832ef0fece8f040378599904d289bc5))

## [2.8.3](https://github.com/sanity-io/ui/compare/v2.8.2...v2.8.3) (2024-07-18)

### Bug Fixes

- **breadcrumbs:** refactor to `useClickOutsideEvent` ([#1395](https://github.com/sanity-io/ui/issues/1395)) ([a4f313d](https://github.com/sanity-io/ui/commit/a4f313d586a03dd349462740dfcd06b00169db1e))

## [2.8.2](https://github.com/sanity-io/ui/compare/v2.8.1...v2.8.2) (2024-07-17)

### Bug Fixes

- revert `useClickOutside` behaviour in dialog & menu ([#1394](https://github.com/sanity-io/ui/issues/1394)) ([686bd1f](https://github.com/sanity-io/ui/commit/686bd1f223fbd9a7e6098418c48bb82a0f0c8ff3))

## [2.8.1](https://github.com/sanity-io/ui/compare/v2.8.0...v2.8.1) (2024-07-17)

### Bug Fixes

- restore `useClickOutside` behaviour, move new logic to `useClickOutsideEvent` ([#1391](https://github.com/sanity-io/ui/issues/1391)) ([d3ac101](https://github.com/sanity-io/ui/commit/d3ac101666f381ab0e6a8b7857e53e6380e6d296))

## [2.8.0](https://github.com/sanity-io/ui/compare/v2.7.0...v2.8.0) (2024-07-17)

### Features

- **useClickOutside:** support react refs ([#1390](https://github.com/sanity-io/ui/issues/1390)) ([cb182db](https://github.com/sanity-io/ui/commit/cb182db8bc3caf5347a33acc2ae8ffc6a69f39b0))

## [2.7.0](https://github.com/sanity-io/ui/compare/v2.6.8...v2.7.0) (2024-07-16)

### Features

- add `useMatchMedia` hook ([0f61001](https://github.com/sanity-io/ui/commit/0f6100174ad2f90bb46e411279c94e7b57c6b57b))
- **usePrefersDark:** support custom getServerSnapshot ([3a02eeb](https://github.com/sanity-io/ui/commit/3a02eebc97175807520141ab7d2e74b59563a8ea))
- **usePrefersReducedMotion:** support custom getServerSnapshot ([5c45dac](https://github.com/sanity-io/ui/commit/5c45dac2d3659637eafc0bcdcb16344c48422867))

### Bug Fixes

- **useMediaIndex:** reduce memory usage ([#1386](https://github.com/sanity-io/ui/issues/1386)) ([f47ca6e](https://github.com/sanity-io/ui/commit/f47ca6e9f6f16471a7fc4adfb93068d9ce9f4f5a))

## [2.6.8](https://github.com/sanity-io/ui/compare/v2.6.7...v2.6.8) (2024-07-12)

### Bug Fixes

- **tooltip:** use layout effect to calculate width ([#1373](https://github.com/sanity-io/ui/issues/1373)) ([d27868e](https://github.com/sanity-io/ui/commit/d27868e1d741a04ab3bf49a101e1e5afbc009d81))

## [2.6.7](https://github.com/sanity-io/ui/compare/v2.6.6...v2.6.7) (2024-07-11)

### Bug Fixes

- revert recent portal/tooltip changes ([#1372](https://github.com/sanity-io/ui/issues/1372)) ([627003e](https://github.com/sanity-io/ui/commit/627003e6929c809434b0b72fe8efeff6b0b577fd)), closes [#1371](https://github.com/sanity-io/ui/issues/1371) [#1370](https://github.com/sanity-io/ui/issues/1370) [#1369](https://github.com/sanity-io/ui/issues/1369)

## [2.6.6](https://github.com/sanity-io/ui/compare/v2.6.5...v2.6.6) (2024-07-11)

### Bug Fixes

- **tooltip:** regression where hover to open stops working ([#1371](https://github.com/sanity-io/ui/issues/1371)) ([038011b](https://github.com/sanity-io/ui/commit/038011b496b02a84992360a73b5f556cf92d870c))

## [2.6.5](https://github.com/sanity-io/ui/compare/v2.6.4...v2.6.5) (2024-07-11)

### Bug Fixes

- **tooltip:** use layout effect to calculate width ([#1370](https://github.com/sanity-io/ui/issues/1370)) ([e39ddbe](https://github.com/sanity-io/ui/commit/e39ddbea9e310fcbd87a43a7a5986261650855fb))

## [2.6.4](https://github.com/sanity-io/ui/compare/v2.6.3...v2.6.4) (2024-07-11)

### Bug Fixes

- reduce layout trashing ([#1369](https://github.com/sanity-io/ui/issues/1369)) ([0cb1cb1](https://github.com/sanity-io/ui/commit/0cb1cb133fbf7f10ee821e9bcfce3a82bca6e5ae))

## [2.6.3](https://github.com/sanity-io/ui/compare/v2.6.2...v2.6.3) (2024-07-08)

### Bug Fixes

- **deps:** update dependency @sanity/icons to ^3.3.0 ([#1364](https://github.com/sanity-io/ui/issues/1364)) ([4bf02f5](https://github.com/sanity-io/ui/commit/4bf02f5495301f567bdace3e32d27bef61b00148))

## [2.6.2](https://github.com/sanity-io/ui/compare/v2.6.1...v2.6.2) (2024-07-08)

### Bug Fixes

- **deps:** update dependency @floating-ui/react-dom to ^2.1.1 ([#1354](https://github.com/sanity-io/ui/issues/1354)) ([4642d8e](https://github.com/sanity-io/ui/commit/4642d8e252e96a697329994e921448e06ed1d151))

## [2.6.1](https://github.com/sanity-io/ui/compare/v2.6.0...v2.6.1) (2024-07-02)

### Bug Fixes

- **menu:** override popover html attribute ([#1351](https://github.com/sanity-io/ui/issues/1351)) ([dc30bc4](https://github.com/sanity-io/ui/commit/dc30bc420a999cee2b5651512edf7ddabad59c32))

## [2.6.0](https://github.com/sanity-io/ui/compare/v2.5.0...v2.6.0) (2024-07-02)

### Features

- **textarea:** support for disabled focus ring ([#1353](https://github.com/sanity-io/ui/issues/1353)) ([5fa6f31](https://github.com/sanity-io/ui/commit/5fa6f3152d4a6bdab8238b74730bc73f3ccc182d))

## [2.5.0](https://github.com/sanity-io/ui/compare/v2.4.0...v2.5.0) (2024-06-25)

### Features

- open on focus prop ([28086f4](https://github.com/sanity-io/ui/commit/28086f481e2499c28452bcf5979cefa4d9c7ece4))
- rename func ([321b4d6](https://github.com/sanity-io/ui/commit/321b4d6fba7ff5828d32a239eaef4a00bae8a955))

## [2.4.0](https://github.com/sanity-io/ui/compare/v2.3.6...v2.4.0) (2024-06-17)

### Features

- add loading bar to toast ([#1346](https://github.com/sanity-io/ui/issues/1346)) ([06f9107](https://github.com/sanity-io/ui/commit/06f910756e8d25d8ea0e175ac6023fc3f27cfcb0))

## [2.3.6](https://github.com/sanity-io/ui/compare/v2.3.5...v2.3.6) (2024-06-14)

### Bug Fixes

- forward child refs to fix regression in [#1343](https://github.com/sanity-io/ui/issues/1343) ([#1350](https://github.com/sanity-io/ui/issues/1350)) ([cab318e](https://github.com/sanity-io/ui/commit/cab318eac9ee9d3036db56eb972442e10fe877b0))

## [2.3.5](https://github.com/sanity-io/ui/compare/v2.3.4...v2.3.5) (2024-06-13)

### Bug Fixes

- react 19 compat issues with children prop ([#1349](https://github.com/sanity-io/ui/issues/1349)) ([98cdd3f](https://github.com/sanity-io/ui/commit/98cdd3f9c986f9b2a7cc70cdbee42d17705868f5))

## [2.3.4](https://github.com/sanity-io/ui/compare/v2.3.3...v2.3.4) (2024-06-13)

### Bug Fixes

- **menu:** allow overriding `selected` property on `MenuButton` ([eae34c1](https://github.com/sanity-io/ui/commit/eae34c1e74c20c8e39644b387fed2a1697c09d85))

## [2.3.3](https://github.com/sanity-io/ui/compare/v2.3.2...v2.3.3) (2024-06-12)

### Bug Fixes

- **theme:** placeholder color in dark mode ([94c5887](https://github.com/sanity-io/ui/commit/94c58870b7ca0f21c35a91cb7e1796a00e3e675d))

## [2.3.2](https://github.com/sanity-io/ui/compare/v2.3.1...v2.3.2) (2024-06-10)

### Bug Fixes

- **button:** use JSX instead of createElement ([d1f5648](https://github.com/sanity-io/ui/commit/d1f56481f639861687baab6b4b08713142df1012))
- **menu-button:** handle child refs safely ([9ca1312](https://github.com/sanity-io/ui/commit/9ca13128b5d010b694196e2c5082c1189edd6a11))
- **menu-group:** use JSX instead of createElement ([061f67d](https://github.com/sanity-io/ui/commit/061f67d6de5ca57345b7b1e7bce88e92f64b9c66))
- **menu-item:** use JSX instead of createElement ([c61aa10](https://github.com/sanity-io/ui/commit/c61aa103d479df3f042bb6b60017ccbdc97fd00d))
- **text-input:** use JSX instead of createElement ([45c1fcf](https://github.com/sanity-io/ui/commit/45c1fcfa897992a511f7593109bdd1e1287e680a))
- **tooltip:** handle child refs safely ([92b12a7](https://github.com/sanity-io/ui/commit/92b12a779e04dc3c0c4f67c464a1d969dda070af))
- **tree-item:** use JSX instead of createElement ([c4d66c5](https://github.com/sanity-io/ui/commit/c4d66c5edb12d3826fd0c878fe7562f1192660b1))

## [2.3.1](https://github.com/sanity-io/ui/compare/v2.3.0...v2.3.1) (2024-06-06)

### Bug Fixes

- **deps:** update dependency @sanity/icons to ^3.2.0 ([#1342](https://github.com/sanity-io/ui/issues/1342)) ([1a09676](https://github.com/sanity-io/ui/commit/1a09676efef49ccd80e759b2d11f4125a55a6197))

## [2.3.0](https://github.com/sanity-io/ui/compare/v2.2.0...v2.3.0) (2024-06-06)

### Features

- deprecate `useForwardedRef` ([#1324](https://github.com/sanity-io/ui/issues/1324)) ([62146b6](https://github.com/sanity-io/ui/commit/62146b6d4de04dc96c5a433d4925b9dbe0f81663))

## [2.2.0](https://github.com/sanity-io/ui/compare/v2.1.14...v2.2.0) (2024-06-04)

### Features

- **card:** add `muted` property ([f70bff6](https://github.com/sanity-io/ui/commit/f70bff6422639dc6fe76a03bd67f09caf9b58c9b))

## [2.1.14](https://github.com/sanity-io/ui/compare/v2.1.13...v2.1.14) (2024-05-29)

### Bug Fixes

- **deps:** update dependency @sanity/icons to v3 ([#1322](https://github.com/sanity-io/ui/issues/1322)) ([b1b31c0](https://github.com/sanity-io/ui/commit/b1b31c0c339ce09a841fff430d2c56cb6301ecf0))

## [2.1.13](https://github.com/sanity-io/ui/compare/v2.1.12...v2.1.13) (2024-05-28)

### Bug Fixes

- **deps:** update dependency react-refractor to ^2.2.0 ([#1316](https://github.com/sanity-io/ui/issues/1316)) ([a156277](https://github.com/sanity-io/ui/commit/a156277ea35f58a35ddd827442d095c389df9c42))

## [2.1.12](https://github.com/sanity-io/ui/compare/v2.1.11...v2.1.12) (2024-05-23)

### Bug Fixes

- **deps:** update dependency @floating-ui/react-dom to ^2.1.0 ([#1309](https://github.com/sanity-io/ui/issues/1309)) ([c0d4ee7](https://github.com/sanity-io/ui/commit/c0d4ee72512c11c97b74424453ec370275cdbb04))

## [2.1.11](https://github.com/sanity-io/ui/compare/v2.1.10...v2.1.11) (2024-05-19)

### Bug Fixes

- pin framer-motion to an earlier version ([#1302](https://github.com/sanity-io/ui/issues/1302)) ([0960b29](https://github.com/sanity-io/ui/commit/0960b297c32c3e3de61fd7364512253fafdb38ed))

## [2.1.10](https://github.com/sanity-io/ui/compare/v2.1.9...v2.1.10) (2024-05-16)

### Bug Fixes

- **deps:** update dependency framer-motion to v11.2.3 ([#1300](https://github.com/sanity-io/ui/issues/1300)) ([d4b319f](https://github.com/sanity-io/ui/commit/d4b319f62b00eb0bfed671a68f0d2a4673f4c987))

## [2.1.9](https://github.com/sanity-io/ui/compare/v2.1.8...v2.1.9) (2024-05-16)

### Bug Fixes

- **deps:** update dependency framer-motion to v11.2.2 ([#1298](https://github.com/sanity-io/ui/issues/1298)) ([398151a](https://github.com/sanity-io/ui/commit/398151aa06ceb17b16d35ee94814d7df725d81c1))

## [2.1.8](https://github.com/sanity-io/ui/compare/v2.1.7...v2.1.8) (2024-05-14)

### Bug Fixes

- **deps:** update dependency framer-motion to v11.2.0 ([#1296](https://github.com/sanity-io/ui/issues/1296)) ([8627815](https://github.com/sanity-io/ui/commit/8627815313aa5aac3244223ca715ffdc5118cdb2))

## [2.1.7](https://github.com/sanity-io/ui/compare/v2.1.6...v2.1.7) (2024-05-11)

### Bug Fixes

- **menu:** remove use of `isElement` ([68f9620](https://github.com/sanity-io/ui/commit/68f9620c0da28847f0d1b0491bda36464866c02e))

## [2.1.6](https://github.com/sanity-io/ui/compare/v2.1.5...v2.1.6) (2024-05-03)

### Bug Fixes

- **deps:** update dependency @floating-ui/react-dom to ^2.0.9 ([#1281](https://github.com/sanity-io/ui/issues/1281)) ([c7148d8](https://github.com/sanity-io/ui/commit/c7148d82e6ec03a1950e85f188464399031de4ca))

## [2.1.5](https://github.com/sanity-io/ui/compare/v2.1.4...v2.1.5) (2024-05-03)

### Bug Fixes

- **theme:** align disabled input colors with button colors ([98710cc](https://github.com/sanity-io/ui/commit/98710cca0e93b255a4eff69e3e3944bae629aa99))
- **theme:** improve avatar colors ([4bbb42a](https://github.com/sanity-io/ui/commit/4bbb42a42ac4d776b2ee08ab0b2043a1fe424791))
- **theme:** improve code and muted colors ([1e33341](https://github.com/sanity-io/ui/commit/1e333414da99e306248379a5eaaff18f22222fa2))
- **theme:** use correct base bg for avatar ([618c194](https://github.com/sanity-io/ui/commit/618c1942aa1e315af22379fbe7c984fc04426e11))

## [2.1.4](https://github.com/sanity-io/ui/compare/v2.1.3...v2.1.4) (2024-04-17)

### Bug Fixes

- **build:** add aliases for named exports ([767b7a7](https://github.com/sanity-io/ui/commit/767b7a7e8ae916082d04c8a65a0c21fafb607d3f))
- **docs:** refer to existing type ([06ddbf2](https://github.com/sanity-io/ui/commit/06ddbf22925da68b2ed667fd53f7638e0e8273ee))

## [2.1.3](https://github.com/sanity-io/ui/compare/v2.1.2...v2.1.3) (2024-04-12)

### Bug Fixes

- remove ssr warning "Detected multiple renderers" ([#1262](https://github.com/sanity-io/ui/issues/1262)) ([c48155b](https://github.com/sanity-io/ui/commit/c48155b23b387b85aed5d309633bfb83f611373b))

## [2.1.2](https://github.com/sanity-io/ui/compare/v2.1.1...v2.1.2) (2024-04-09)

### Bug Fixes

- **deps:** Update non-major ([#1259](https://github.com/sanity-io/ui/issues/1259)) ([e83cd73](https://github.com/sanity-io/ui/commit/e83cd7320c9c5650494f3e796bcc0325bd50d0b9))

## [2.1.1](https://github.com/sanity-io/ui/compare/v2.1.0...v2.1.1) (2024-04-09)

### Bug Fixes

- better esm.sh support ([60dc2a9](https://github.com/sanity-io/ui/commit/60dc2a9d40f587755131fc0fa29bc3644baac726))

## [2.1.0](https://github.com/sanity-io/ui/compare/v2.0.16...v2.1.0) (2024-04-08)

### Features

- **ui:** improve disabled button contrast ([fc328b6](https://github.com/sanity-io/ui/commit/fc328b620412bdd9217679f455c825079656cd80))

## [2.0.16](https://github.com/sanity-io/ui/compare/v2.0.15...v2.0.16) (2024-04-05)

### Bug Fixes

- **deps:** Update non-major ([#1253](https://github.com/sanity-io/ui/issues/1253)) ([545fcd2](https://github.com/sanity-io/ui/commit/545fcd20f537313ca8a070da17a21c0dda97bcff))

## [2.0.15](https://github.com/sanity-io/ui/compare/v2.0.14...v2.0.15) (2024-04-05)

### Bug Fixes

- **deps:** update non-major ([#1251](https://github.com/sanity-io/ui/issues/1251)) ([2751101](https://github.com/sanity-io/ui/commit/27511013f401c0857b02919763b3372846718aca))

## [2.0.14](https://github.com/sanity-io/ui/compare/v2.0.13...v2.0.14) (2024-04-03)

### Bug Fixes

- allow using Tooltips in SSR apps ([889ea42](https://github.com/sanity-io/ui/commit/889ea42b51df469be47da427f2489f85905f0480))

## [2.0.13](https://github.com/sanity-io/ui/compare/v2.0.12...v2.0.13) (2024-04-02)

### Bug Fixes

- remove `type: commonjs` to fix regression affecting Next.js ([#1247](https://github.com/sanity-io/ui/issues/1247)) ([c7b7915](https://github.com/sanity-io/ui/commit/c7b7915759157763a9dad890e920e843ee585349))

## [2.0.12](https://github.com/sanity-io/ui/compare/v2.0.11...v2.0.12) (2024-03-20)

### Bug Fixes

- **deps:** Update non-major ([#1242](https://github.com/sanity-io/ui/issues/1242)) ([cfaa444](https://github.com/sanity-io/ui/commit/cfaa444e2f42b6bc31daf9774218e9e75430d410))

## [2.0.11](https://github.com/sanity-io/ui/compare/v2.0.10...v2.0.11) (2024-03-20)

### Bug Fixes

- ship ESM with `.mjs` extensions, import `styled-components` correctly ([1ad5a02](https://github.com/sanity-io/ui/commit/1ad5a02320434104dbe15dbd519e2db488fb15e7))

## [2.0.10](https://github.com/sanity-io/ui/compare/v2.0.9...v2.0.10) (2024-03-12)

### Bug Fixes

- **deps:** downgrade `framer-motion` as it breaks `sanity/presentation` ([0b644dd](https://github.com/sanity-io/ui/commit/0b644dd5270469c9b502b250db0c2d148051c266))

## [2.0.9](https://github.com/sanity-io/ui/compare/v2.0.8...v2.0.9) (2024-03-12)

### Bug Fixes

- **deps:** update non-major ([#1235](https://github.com/sanity-io/ui/issues/1235)) ([363d263](https://github.com/sanity-io/ui/commit/363d26317f142a7af417c46829c2348acaeddedb))

## [2.0.8](https://github.com/sanity-io/ui/compare/v2.0.7...v2.0.8) (2024-03-12)

### Bug Fixes

- add missing `theme.js` legacy export ([7e04c57](https://github.com/sanity-io/ui/commit/7e04c574ab8d5a5184fb2c4b6f83bbe623b2642d))

## [2.0.7](https://github.com/sanity-io/ui/compare/v2.0.6...v2.0.7) (2024-02-21)

### Bug Fixes

- **deps:** update non-major ([#1228](https://github.com/sanity-io/ui/issues/1228)) ([b35ef5f](https://github.com/sanity-io/ui/commit/b35ef5f9ba7354e658e921b973a7efc0f506a004))

## [2.0.6](https://github.com/sanity-io/ui/compare/v2.0.5...v2.0.6) (2024-02-21)

### Bug Fixes

- **deps:** update non-major ([#1226](https://github.com/sanity-io/ui/issues/1226)) ([d67fc98](https://github.com/sanity-io/ui/commit/d67fc98f045de8a96eaded18016fe43a6999f233))

## [2.0.5](https://github.com/sanity-io/ui/compare/v2.0.4...v2.0.5) (2024-02-21)

### Bug Fixes

- **deps:** update non-major ([#1224](https://github.com/sanity-io/ui/issues/1224)) ([f978c3c](https://github.com/sanity-io/ui/commit/f978c3ca2fe6cc730992fe8493599ccc02da8ae6))

## [2.0.4](https://github.com/sanity-io/ui/compare/v2.0.3...v2.0.4) (2024-02-21)

### Bug Fixes

- minify bundle ([1a4cbfc](https://github.com/sanity-io/ui/commit/1a4cbfc3a6d378555a52003640f6832cfd98ff7f))

## [2.0.3](https://github.com/sanity-io/ui/compare/v2.0.2...v2.0.3) (2024-02-16)

### Bug Fixes

- **a11y:** support the `prefers-reduced-motion: reduce` media query ([#1222](https://github.com/sanity-io/ui/issues/1222)) ([c3f60a5](https://github.com/sanity-io/ui/commit/c3f60a5b0f5ebf1e68d08ec5569c843391043f53))
- reduce toast context rerenders ([#1221](https://github.com/sanity-io/ui/issues/1221)) ([9362961](https://github.com/sanity-io/ui/commit/9362961ee34154ffe4af8193371c0d12e6f9052e))

## [2.0.2](https://github.com/sanity-io/ui/compare/v2.0.1...v2.0.2) (2024-02-08)

### Bug Fixes

- **deps:** Update dependency framer-motion to v11 ([#1220](https://github.com/sanity-io/ui/issues/1220)) ([20e09ba](https://github.com/sanity-io/ui/commit/20e09ba2b3c98668277ab5bfdc594399b5afb29c))

## [2.0.1](https://github.com/sanity-io/ui/compare/v2.0.0...v2.0.1) (2024-01-18)

### Bug Fixes

- **popover:** default open popover has incorrect position ([#1217](https://github.com/sanity-io/ui/issues/1217)) ([953d789](https://github.com/sanity-io/ui/commit/953d789691bc6c2c19c6cc29629d77ee51ba3c1c))

## [2.0.0](https://github.com/sanity-io/ui/compare/v1.9.3...v2.0.0) (2024-01-16)

### ⚠ BREAKING CHANGES

- **default-theme:** add support for component-level focus ring configuration (#1140)
- add inter to default (non-code) font stack

### Features

- add `buildTheme` function ([b09226e](https://github.com/sanity-io/ui/commit/b09226e0e7f64b58845370340310d0ce6dcc47e7))
- add animate support to popovers, add custom origin middleware and animate from reference origin ([#1194](https://github.com/sanity-io/ui/issues/1194)) ([9ee54ba](https://github.com/sanity-io/ui/commit/9ee54ba959c4530309e9be91639c1ecab1f8b9d8))
- add inter to default (non-code) font stack ([23baaa6](https://github.com/sanity-io/ui/commit/23baaa660df77c4d30a697fbf67f73bd0ba6c4c0))
- add radius='full' support and supporting stories ([#1150](https://github.com/sanity-io/ui/issues/1150)) ([e9adb5b](https://github.com/sanity-io/ui/commit/e9adb5b38cbba53f0647971ab36677bd5ce223fb))
- allow tooltip arrows to be hidden ([22c6f73](https://github.com/sanity-io/ui/commit/22c6f73a9daa91f5625c8a8b0878e873f1fb975c))
- **animations:** add animations to dialog and tooltips. ([#1187](https://github.com/sanity-io/ui/issues/1187)) ([6cb872f](https://github.com/sanity-io/ui/commit/6cb872fa2bee5cdbe9a7238cf0aac3840057111a))
- **avatar:** implement avatar sizes ([8deb370](https://github.com/sanity-io/ui/commit/8deb3709b9c7f3cdfb66d88a67d7bfacafa4382f))
- **button:** change focus ring width ([#1158](https://github.com/sanity-io/ui/issues/1158)) ([b4b14cc](https://github.com/sanity-io/ui/commit/b4b14ccff3d84e28cc8b24e38cbb17f1e88a8e02))
- **buttons:** add support for width=fill prop ([#1175](https://github.com/sanity-io/ui/issues/1175)) ([a2006cd](https://github.com/sanity-io/ui/commit/a2006cdd9320f43136e2ea7d3724d8ee8fcb50f7))
- **button:** update defaults ([e213d90](https://github.com/sanity-io/ui/commit/e213d902d9b85cf033ceb02737eec6d164f046f5))
- **button:** update styles to match facelift designs ([#1142](https://github.com/sanity-io/ui/issues/1142)) ([836a506](https://github.com/sanity-io/ui/commit/836a5068fcb797bdb67d4b1e846f649be1097ac0)), closes [#1143](https://github.com/sanity-io/ui/issues/1143)
- **cssvars:** replace color theming through styled-components for css vars. ([#1152](https://github.com/sanity-io/ui/issues/1152)) ([bbb78e3](https://github.com/sanity-io/ui/commit/bbb78e31dc416227d9bca32cd56634cc8f54b2da))
- **default-theme:** add support for component-level focus ring configuration ([#1140](https://github.com/sanity-io/ui/issues/1140)) ([eee10a1](https://github.com/sanity-io/ui/commit/eee10a10be014442f11bc2e99ea2ffb7f8fb62bb)), closes [#1141](https://github.com/sanity-io/ui/issues/1141)
- **default-theme:** update color palette ([#1137](https://github.com/sanity-io/ui/issues/1137)) ([e01d0ad](https://github.com/sanity-io/ui/commit/e01d0ad8c2e48ab4fbd0b3e72203d76bc12ba546))
- **dialog:** update styles and add corresponding stories ([#1155](https://github.com/sanity-io/ui/issues/1155)) ([5741633](https://github.com/sanity-io/ui/commit/57416331827e6a570e7347270030d1130cf48b02)), closes [#1156](https://github.com/sanity-io/ui/issues/1156) [#1161](https://github.com/sanity-io/ui/issues/1161)
- **figma:** initialize figma plugin ([c82b4ca](https://github.com/sanity-io/ui/commit/c82b4cab95717804dee311c1c8d28d3d9bda7499))
- force semibold on dialog headers ([6303677](https://github.com/sanity-io/ui/commit/63036774acb882e122e3d188dcd16c13946d0759))
- introduce `'@sanity/ui/theme'` export ([b38f35a](https://github.com/sanity-io/ui/commit/b38f35a174a6226f0be1f5b82c5f4f9c2c5e550b))
- **kbd:** update primitive style, minor storybook cleanup ([#1157](https://github.com/sanity-io/ui/issues/1157)) ([b0a4082](https://github.com/sanity-io/ui/commit/b0a40825ab759a09398e0e4410df0253d61484d6))
- **menu:** update menu and menu items styles ([#1166](https://github.com/sanity-io/ui/issues/1166)) ([c2e5ebc](https://github.com/sanity-io/ui/commit/c2e5ebc8343733b16c5803582530bdda135975db))
- reduce autocomplete radii ([db3484a](https://github.com/sanity-io/ui/commit/db3484ad1ab203cde220016d7fca134eb0ee3fb0))
- reduce default button focus width ([2ff2b63](https://github.com/sanity-io/ui/commit/2ff2b631066b1b10375bb9b312d0378590b7a692))
- release 2.0 ([0ac1c8f](https://github.com/sanity-io/ui/commit/0ac1c8f220b5e4dc1a639c0521ebc8b48e4de7be))
- remove dialog header + footer borders ([dd826ad](https://github.com/sanity-io/ui/commit/dd826ad0580126e09e0618d17e7c48255b25402f))
- **tab:** update styles and add corresponding stories ([#1159](https://github.com/sanity-io/ui/issues/1159)) ([2988785](https://github.com/sanity-io/ui/commit/2988785981c13f956e528a35036218de4f0bb594))
- **theme:** add avatar size ([9129e6f](https://github.com/sanity-io/ui/commit/9129e6fffab9b3f132ba2ec189d19ae05f47662c))
- **theme:** add label font size ([abb9bb2](https://github.com/sanity-io/ui/commit/abb9bb23a0cbf7326b8ad804f092d3df0c155610))
- **theme:** parse parse compile color mix ([2d049be](https://github.com/sanity-io/ui/commit/2d049be2af1e97a9ccf25341d8b462df116245b6))
- **tooltip:** update styles and corresponding stories ([#1160](https://github.com/sanity-io/ui/issues/1160)) ([34bf88d](https://github.com/sanity-io/ui/commit/34bf88dc0192cd70d051998b2a77e17850988fb7))
- tweak default avatar image sizes, fix avatar arrow stacking context ([1c5348d](https://github.com/sanity-io/ui/commit/1c5348de7d3b4d77519e3fea9cb3027a80ff3e83))
- update avatar styles ([#1183](https://github.com/sanity-io/ui/issues/1183)) ([f7d4b94](https://github.com/sanity-io/ui/commit/f7d4b9481fdfd07263ef657c0d61fefb9df24d36))
- update badge background colors ([70b669c](https://github.com/sanity-io/ui/commit/70b669cf566586bd941dce7e037d430e7e4dac13))
- update default avatar sizes ([a288f75](https://github.com/sanity-io/ui/commit/a288f752869beb22330cc67d1bc25487b368d446))
- update KBD styles and default props ([7c837a0](https://github.com/sanity-io/ui/commit/7c837a0bc9bd280ad892381a810eaf8cdb2f31de))
- update select component icon ([7366ef0](https://github.com/sanity-io/ui/commit/7366ef0b9ee775f38364e5d6a14d195369b21d40))
- update toast styles ([0f89cc6](https://github.com/sanity-io/ui/commit/0f89cc643a9cf4ac14954f200dc982862beb8973))
- update various input styles ([#1147](https://github.com/sanity-io/ui/issues/1147)) ([fe53370](https://github.com/sanity-io/ui/commit/fe53370af979225d92a846af0aa2cf4e15645f79)), closes [#1144](https://github.com/sanity-io/ui/issues/1144) [#1145](https://github.com/sanity-io/ui/issues/1145) [#1146](https://github.com/sanity-io/ui/issues/1146)

### Bug Fixes

- add stretch fallbacks on card + selectable button styles, add mozilla fallback ([981194d](https://github.com/sanity-io/ui/commit/981194d2cb22670ab9dbdae88bd23e070b387a80))
- adjust colors ([0e4cabe](https://github.com/sanity-io/ui/commit/0e4cabe6e5b1ee83240e0b530315dfed0efa7aff))
- **avatar:** use label font ([27e655d](https://github.com/sanity-io/ui/commit/27e655d31b7717edffc6026a810ba010f15e2ad7))
- **badge:** set color using variable ([ddeb0d8](https://github.com/sanity-io/ui/commit/ddeb0d8e6a606586ff87ccd746778771a2d8847b))
- **badge:** use regular font weight ([b72b338](https://github.com/sanity-io/ui/commit/b72b338c6d7c9b157e17b4d4c4b7290be30124ff))
- **build:** update keywords ([74cfd4d](https://github.com/sanity-io/ui/commit/74cfd4d985199a4dad5404b58b76b649b1c61f45))
- **build:** update node version ([ce69f9d](https://github.com/sanity-io/ui/commit/ce69f9dbf5b006b9b739cc65961901408a320f79))
- **build:** update node version ([e54707c](https://github.com/sanity-io/ui/commit/e54707cc8d8e3905c242f1e1cf18ba8f719b2557))
- **button:** button with right icon is pushed to the end ([#1195](https://github.com/sanity-io/ui/issues/1195)) ([ad87933](https://github.com/sanity-io/ui/commit/ad87933f9cb1b58ad96d1b7f0154cd9a36b0158e))
- **button:** default mode ([e7e3d32](https://github.com/sanity-io/ui/commit/e7e3d3220036ce3430a0efa26e4bdac5a18f867f))
- **button:** render styles ([35e0a91](https://github.com/sanity-io/ui/commit/35e0a91e6ef9e90498ede3aadbb1942d40b48dc1))
- **button:** set vertical alignment to fix unwanted margin ([4d7851f](https://github.com/sanity-io/ui/commit/4d7851f453f8865ce6da3ef0503f71e07e47c759))
- **card:** add color backdrop variable ([dbcdccd](https://github.com/sanity-io/ui/commit/dbcdccde3f227bd034b944a44568377dd53031a8))
- **card:** only set focus ring variable when :focus-visible ([757a0d0](https://github.com/sanity-io/ui/commit/757a0d085914ee3fae4820818c9c68d18990ea78))
- **checkbox:** adjust colors ([7f2e7d3](https://github.com/sanity-io/ui/commit/7f2e7d34c1cc1873e51f0f69747195edaba9e997))
- **core:** add font-weight for strong font in heading ([#1204](https://github.com/sanity-io/ui/issues/1204)) ([6c430b3](https://github.com/sanity-io/ui/commit/6c430b31f8ae9452bd1009434d23358e75aa31ca))
- **core:** improve defaults ([8d4d5d9](https://github.com/sanity-io/ui/commit/8d4d5d96c12c64dfcd64e20a7302d8dca005c73e))
- correctly prefix unstable props ([4e30a56](https://github.com/sanity-io/ui/commit/4e30a562b8fcf2da0e4ef7ac79a4d2f9dbd165d9))
- darken backdrop color in light mode ([a12a0df](https://github.com/sanity-io/ui/commit/a12a0df746b0764dffd9c14455a7e98f64e82155))
- **deps:** add `react-is` peer dependency ([a9549a8](https://github.com/sanity-io/ui/commit/a9549a8b8d614e394319491302de54eb7b3f1072))
- **deps:** update @sanity/color ([a357c77](https://github.com/sanity-io/ui/commit/a357c772d21c2a71cdb29de01ace041aad95bd3b))
- **deps:** update `@sanity/color` ([2207abf](https://github.com/sanity-io/ui/commit/2207abf621e3bac7bc3fb4cf1caa145375084371))
- **deps:** update `@sanity/color` ([185d5a7](https://github.com/sanity-io/ui/commit/185d5a73a77c1cef0566c47d5af961de609a83a5))
- **deps:** update `@sanity/color` ([deeaed1](https://github.com/sanity-io/ui/commit/deeaed1d4df3f3f315997eff19f93e9568f5c029))
- **deps:** upgrade `@sanity/color` ([780ee0b](https://github.com/sanity-io/ui/commit/780ee0b57136710fde928e88eb52d8a822d3c6dd))
- **dialog:** adjust padding ([c4f7858](https://github.com/sanity-io/ui/commit/c4f785824ee4d7214698e3eafac20aa82cd15a2a))
- **dialog:** fix padding ([5ca95c5](https://github.com/sanity-io/ui/commit/5ca95c517a6a849661cbdffe89fd52f512e839d8))
- **dialog:** update dialog design ([#1169](https://github.com/sanity-io/ui/issues/1169)) ([477f495](https://github.com/sanity-io/ui/commit/477f49522f39dcbe00a1b97fb190a17ce268e3aa))
- do not scale icon strokes ([0740c6b](https://github.com/sanity-io/ui/commit/0740c6bf08662c08e4304d9d1e32cbd38a7ae09f))
- ensure button primitives use the correct default mode ([ccdb59e](https://github.com/sanity-io/ui/commit/ccdb59ea64dc1be857a5947819391c805b1c7622))
- **facelift:** add unstableDisableFocusRing prop to text inputs ([#1184](https://github.com/sanity-io/ui/issues/1184)) ([6ded803](https://github.com/sanity-io/ui/commit/6ded803d722a254139edbe92a7c63d6ce72ab2c0))
- **figma:** export muted bg ([0a3a9e2](https://github.com/sanity-io/ui/commit/0a3a9e286adf6d0af3cc94e3492f997cb1d0e890))
- **figma:** update plugin ([5229ace](https://github.com/sanity-io/ui/commit/5229ace9cbcc1f7cf1549b273ee75ac71c0687c5))
- improve scale transitions for non-retina screens ([#1200](https://github.com/sanity-io/ui/issues/1200)) ([3e52721](https://github.com/sanity-io/ui/commit/3e52721691157a61ec7b02aacb0289870a0d55cd))
- **kbd:** vertical alignment ([cc8bc61](https://github.com/sanity-io/ui/commit/cc8bc61f8ba35e2954392bdb11e31a76f2493f1e))
- **menu-button:** close menus containing selected items when re-clicking the menu button ([#1193](https://github.com/sanity-io/ui/issues/1193)) ([7b60c32](https://github.com/sanity-io/ui/commit/7b60c328a1ab00a1637e71de293affef5d4cbb9d))
- **peer-deps:** remove `react-is` from peer deps ([49a832c](https://github.com/sanity-io/ui/commit/49a832c47d0da8a17bed049993784a6318580d9a))
- **popover:** disable `arrow` by default ([9c1548e](https://github.com/sanity-io/ui/commit/9c1548e2a65b9ddede2f5612669e140a3731e0b7))
- remove `unknown prop "animate"` console warning ([aaa353c](https://github.com/sanity-io/ui/commit/aaa353cc58efb83351074c8ffcce270fd4b41b7b))
- remove crossfade pollution on fade in transitions ([#1201](https://github.com/sanity-io/ui/issues/1201)) ([591cea3](https://github.com/sanity-io/ui/commit/591cea343d72278a087bb19e9313d2d0cd16716c))
- remove unused `focusRing` from legacy ThemeColor interface ([#1207](https://github.com/sanity-io/ui/issues/1207)) ([2a4d9b6](https://github.com/sanity-io/ui/commit/2a4d9b6e7b152ce786198f6080f7752ffeda8413))
- revert changes for css variables ([#1172](https://github.com/sanity-io/ui/issues/1172)) ([7cea0a3](https://github.com/sanity-io/ui/commit/7cea0a335a7427a4ea84801762d56d9008336bc9))
- revert dialog padding, include margins, add hidden close button story ([d0af39d](https://github.com/sanity-io/ui/commit/d0af39d8f3cc4800b578c337849c209b93f9d4bd))
- revert rounded border style in tabs ([a668b11](https://github.com/sanity-io/ui/commit/a668b11311c83dfa956ecd7bec552cd2148621c9))
- **select:** default to `radius=2` ([8ac48c2](https://github.com/sanity-io/ui/commit/8ac48c2f8c972449a689f70ee9ccc770ae4b7bcf))
- simplify dialog header padding ([2c5fee1](https://github.com/sanity-io/ui/commit/2c5fee1e45958c45ba9e4c009ac03ea30276738e))
- **switch:** adjust handle shadow ([604ac42](https://github.com/sanity-io/ui/commit/604ac42245c5dd5520245003dc2d7e25216287c4))
- **switch:** improve checked read-only state ([6320d59](https://github.com/sanity-io/ui/commit/6320d592b288a36c901cd475482ba21ec5d851d0))
- **text-input:** improve styles ([eacee35](https://github.com/sanity-io/ui/commit/eacee356cab613f0c1435e1d8da7428fb33f77b6))
- **theme:** add resolved key to v2 theme ([#1203](https://github.com/sanity-io/ui/issues/1203)) ([c81bc6d](https://github.com/sanity-io/ui/commit/c81bc6d4a43bacb35ab7653abb5340106597fa78))
- **theme:** adjust syntax colors ([a264240](https://github.com/sanity-io/ui/commit/a264240dd1834397c37b7008a7edc8d6eaaec3a0))
- **theme:** adjust vertical trimming ([a00a989](https://github.com/sanity-io/ui/commit/a00a989dd95ea63f3486b461320d11ceccb4b594))
- **theme:** improve backwards compatibility ([01da5eb](https://github.com/sanity-io/ui/commit/01da5ebebbfff67d245f496fc000f26e0f97859f))
- **theme:** improve backwards compatibility ([54c80ba](https://github.com/sanity-io/ui/commit/54c80ba53af05e28c855711ce31f2610de5a22f0))
- **theme:** improve color tokens ([27bea7d](https://github.com/sanity-io/ui/commit/27bea7d28c3e979b680fe8716e5e83adf4c48930))
- **theme:** improve colors ([6eed99d](https://github.com/sanity-io/ui/commit/6eed99d2af9250b45a1b53624c8f40bcf4a2599f))
- **theme:** increase switch padding ([e99251d](https://github.com/sanity-io/ui/commit/e99251d6de53c0a50cd1e4b81bc170ce8945803f))
- **theme:** re-introduce base focusRing value and mark as deprecated ([#1162](https://github.com/sanity-io/ui/issues/1162)) ([1fc3106](https://github.com/sanity-io/ui/commit/1fc3106646eac298461e068152fce9514d696786))
- **theme:** restore selectable in v0 theme ([#1206](https://github.com/sanity-io/ui/issues/1206)) ([98447fe](https://github.com/sanity-io/ui/commit/98447fe6dbd3bf58c2905f5cbe593316b8cbe89c))
- **theme:** support 0 opacity ([ce9929e](https://github.com/sanity-io/ui/commit/ce9929e0d4cf870903a5891e86339d80dd797ddb))
- **theme:** tweak colors ([6bbfa8a](https://github.com/sanity-io/ui/commit/6bbfa8a0b4c50207bd204be5eb17ac56ae741f4e))
- **theme:** update avatar and badge ts descriptions, mark them as internal ([ec329df](https://github.com/sanity-io/ui/commit/ec329dfabb6f4ee8a60b671966c00468f4132ab3))
- **theme:** update container width size ([#1198](https://github.com/sanity-io/ui/issues/1198)) ([9ba891e](https://github.com/sanity-io/ui/commit/9ba891eae34a4d1444f4c48138ce92f78ee2a67e))
- **tooltip:** disable arrow by default ([fabcbde](https://github.com/sanity-io/ui/commit/fabcbdec3c663a4e9983cf41db094366c9d9ef79))
- **tooltips:** fixes for TooltipDelayGroup, onClose and nested ([#1186](https://github.com/sanity-io/ui/issues/1186)) ([345e887](https://github.com/sanity-io/ui/commit/345e8874f3ecd698ed78b73410af4af53120e2a4))
- **tooltips:** update default fallback placements ([#1185](https://github.com/sanity-io/ui/issues/1185)) ([117fe85](https://github.com/sanity-io/ui/commit/117fe8571fbd45021ff43c2acb78f40c24fe8728))
- **tree:** default font size and padding ([8c279b4](https://github.com/sanity-io/ui/commit/8c279b47cdf16d64a0ab4f70bc6f76233b472b3a))
- tweak default tooltip motion values ([608f66a](https://github.com/sanity-io/ui/commit/608f66adc9044867134fb500ccfaa6be45f18f03))
- update default values for <Badge> ([aaa5708](https://github.com/sanity-io/ui/commit/aaa57082a58e22f97b18ac7c56985b62a7858ac9))
- update default values for <MenuItem>, <TextArea> and <TextInput> ([82dc8d2](https://github.com/sanity-io/ui/commit/82dc8d2840b12bd5fc105bd63533546fff9c098c))
- update legacy focusRing values ([cc1c7be](https://github.com/sanity-io/ui/commit/cc1c7be763f62803b3760dff5fa4c3298a0b6547))
- update types [skip ci] ([4725af4](https://github.com/sanity-io/ui/commit/4725af4b4f571569a89dab38b777850502225203))
- **vars:** minimum implementation for colors legacy support ([#1167](https://github.com/sanity-io/ui/issues/1167)) ([aca0675](https://github.com/sanity-io/ui/commit/aca0675499d01c674d93e984701f6033146d20e3))

## [2.0.0-beta.23](https://github.com/sanity-io/ui/compare/v2.0.0-beta.22...v2.0.0-beta.23) (2024-01-15)

### Bug Fixes

- ensure button primitives use the correct default mode ([ccdb59e](https://github.com/sanity-io/ui/commit/ccdb59ea64dc1be857a5947819391c805b1c7622))

## [2.0.0-beta.22](https://github.com/sanity-io/ui/compare/v2.0.0-beta.21...v2.0.0-beta.22) (2024-01-15)

### Bug Fixes

- **theme:** update avatar and badge ts descriptions, mark them as internal ([ec329df](https://github.com/sanity-io/ui/commit/ec329dfabb6f4ee8a60b671966c00468f4132ab3))

## [2.0.0-beta.21](https://github.com/sanity-io/ui/compare/v2.0.0-beta.20...v2.0.0-beta.21) (2024-01-15)

### Bug Fixes

- remove unused `focusRing` from legacy ThemeColor interface ([#1207](https://github.com/sanity-io/ui/issues/1207)) ([2a4d9b6](https://github.com/sanity-io/ui/commit/2a4d9b6e7b152ce786198f6080f7752ffeda8413))

## [2.0.0-beta.20](https://github.com/sanity-io/ui/compare/v2.0.0-beta.19...v2.0.0-beta.20) (2024-01-15)

### Bug Fixes

- **theme:** restore selectable in v0 theme ([#1206](https://github.com/sanity-io/ui/issues/1206)) ([98447fe](https://github.com/sanity-io/ui/commit/98447fe6dbd3bf58c2905f5cbe593316b8cbe89c))

## [2.0.0-beta.19](https://github.com/sanity-io/ui/compare/v2.0.0-beta.18...v2.0.0-beta.19) (2024-01-14)

### Bug Fixes

- darken backdrop color in light mode ([a12a0df](https://github.com/sanity-io/ui/commit/a12a0df746b0764dffd9c14455a7e98f64e82155))
- **deps:** update @sanity/color ([a357c77](https://github.com/sanity-io/ui/commit/a357c772d21c2a71cdb29de01ace041aad95bd3b))

## [2.0.0-beta.18](https://github.com/sanity-io/ui/compare/v2.0.0-beta.17...v2.0.0-beta.18) (2024-01-11)

### Bug Fixes

- **core:** add font-weight for strong font in heading ([#1204](https://github.com/sanity-io/ui/issues/1204)) ([6c430b3](https://github.com/sanity-io/ui/commit/6c430b31f8ae9452bd1009434d23358e75aa31ca))

## [2.0.0-beta.17](https://github.com/sanity-io/ui/compare/v2.0.0-beta.16...v2.0.0-beta.17) (2024-01-10)

### Bug Fixes

- remove `unknown prop "animate"` console warning ([aaa353c](https://github.com/sanity-io/ui/commit/aaa353cc58efb83351074c8ffcce270fd4b41b7b))

## [2.0.0-beta.16](https://github.com/sanity-io/ui/compare/v2.0.0-beta.15...v2.0.0-beta.16) (2024-01-09)

### Bug Fixes

- **theme:** add resolved key to v2 theme ([#1203](https://github.com/sanity-io/ui/issues/1203)) ([c81bc6d](https://github.com/sanity-io/ui/commit/c81bc6d4a43bacb35ab7653abb5340106597fa78))

## [2.0.0-beta.15](https://github.com/sanity-io/ui/compare/v2.0.0-beta.14...v2.0.0-beta.15) (2024-01-05)

### Bug Fixes

- remove crossfade pollution on fade in transitions ([#1201](https://github.com/sanity-io/ui/issues/1201)) ([591cea3](https://github.com/sanity-io/ui/commit/591cea343d72278a087bb19e9313d2d0cd16716c))

## [2.0.0-beta.14](https://github.com/sanity-io/ui/compare/v2.0.0-beta.13...v2.0.0-beta.14) (2024-01-03)

### Bug Fixes

- improve scale transitions for non-retina screens ([#1200](https://github.com/sanity-io/ui/issues/1200)) ([3e52721](https://github.com/sanity-io/ui/commit/3e52721691157a61ec7b02aacb0289870a0d55cd))

## [2.0.0-beta.13](https://github.com/sanity-io/ui/compare/v2.0.0-beta.12...v2.0.0-beta.13) (2023-12-17)

### Bug Fixes

- **theme:** update container width size ([#1198](https://github.com/sanity-io/ui/issues/1198)) ([9ba891e](https://github.com/sanity-io/ui/commit/9ba891eae34a4d1444f4c48138ce92f78ee2a67e))

## [2.0.0-beta.12](https://github.com/sanity-io/ui/compare/v2.0.0-beta.11...v2.0.0-beta.12) (2023-12-15)

### Bug Fixes

- **button:** button with right icon is pushed to the end ([#1195](https://github.com/sanity-io/ui/issues/1195)) ([ad87933](https://github.com/sanity-io/ui/commit/ad87933f9cb1b58ad96d1b7f0154cd9a36b0158e))

## [2.0.0-beta.11](https://github.com/sanity-io/ui/compare/v2.0.0-beta.10...v2.0.0-beta.11) (2023-12-15)

### Bug Fixes

- **text-input:** improve styles ([eacee35](https://github.com/sanity-io/ui/commit/eacee356cab613f0c1435e1d8da7428fb33f77b6))
- **theme:** improve color tokens ([27bea7d](https://github.com/sanity-io/ui/commit/27bea7d28c3e979b680fe8716e5e83adf4c48930))

## [2.0.0-beta.10](https://github.com/sanity-io/ui/compare/v2.0.0-beta.9...v2.0.0-beta.10) (2023-12-14)

### Bug Fixes

- **switch:** improve checked read-only state ([6320d59](https://github.com/sanity-io/ui/commit/6320d592b288a36c901cd475482ba21ec5d851d0))

## [2.0.0-beta.9](https://github.com/sanity-io/ui/compare/v2.0.0-beta.8...v2.0.0-beta.9) (2023-12-14)

### Bug Fixes

- **deps:** add `react-is` peer dependency ([a9549a8](https://github.com/sanity-io/ui/commit/a9549a8b8d614e394319491302de54eb7b3f1072))

## [2.0.0-beta.8](https://github.com/sanity-io/ui/compare/v2.0.0-beta.7...v2.0.0-beta.8) (2023-12-14)

### Features

- **theme:** parse parse compile color mix ([2d049be](https://github.com/sanity-io/ui/commit/2d049be2af1e97a9ccf25341d8b462df116245b6))

### Bug Fixes

- **deps:** update `@sanity/color` ([2207abf](https://github.com/sanity-io/ui/commit/2207abf621e3bac7bc3fb4cf1caa145375084371))
- **switch:** adjust handle shadow ([604ac42](https://github.com/sanity-io/ui/commit/604ac42245c5dd5520245003dc2d7e25216287c4))
- **theme:** increase switch padding ([e99251d](https://github.com/sanity-io/ui/commit/e99251d6de53c0a50cd1e4b81bc170ce8945803f))
- **theme:** tweak colors ([6bbfa8a](https://github.com/sanity-io/ui/commit/6bbfa8a0b4c50207bd204be5eb17ac56ae741f4e))

## [2.0.0-beta.7](https://github.com/sanity-io/ui/compare/v2.0.0-beta.6...v2.0.0-beta.7) (2023-12-14)

### Bug Fixes

- **build:** update node version ([ce69f9d](https://github.com/sanity-io/ui/commit/ce69f9dbf5b006b9b739cc65961901408a320f79))

## [2.0.0-beta.6](https://github.com/sanity-io/ui/compare/v2.0.0-beta.5...v2.0.0-beta.6) (2023-12-14)

### Bug Fixes

- **badge:** use regular font weight ([b72b338](https://github.com/sanity-io/ui/commit/b72b338c6d7c9b157e17b4d4c4b7290be30124ff))
- **build:** update keywords ([74cfd4d](https://github.com/sanity-io/ui/commit/74cfd4d985199a4dad5404b58b76b649b1c61f45))
- **build:** update node version ([e54707c](https://github.com/sanity-io/ui/commit/e54707cc8d8e3905c242f1e1cf18ba8f719b2557))
- **card:** add color backdrop variable ([dbcdccd](https://github.com/sanity-io/ui/commit/dbcdccde3f227bd034b944a44568377dd53031a8))
- **peer-deps:** remove `react-is` from peer deps ([49a832c](https://github.com/sanity-io/ui/commit/49a832c47d0da8a17bed049993784a6318580d9a))
- **select:** default to `radius=2` ([8ac48c2](https://github.com/sanity-io/ui/commit/8ac48c2f8c972449a689f70ee9ccc770ae4b7bcf))
- **theme:** adjust syntax colors ([a264240](https://github.com/sanity-io/ui/commit/a264240dd1834397c37b7008a7edc8d6eaaec3a0))

## [2.0.0-beta.5](https://github.com/sanity-io/ui/compare/v2.0.0-beta.4...v2.0.0-beta.5) (2023-12-13)

### Features

- add animate support to popovers, add custom origin middleware and animate from reference origin ([#1194](https://github.com/sanity-io/ui/issues/1194)) ([9ee54ba](https://github.com/sanity-io/ui/commit/9ee54ba959c4530309e9be91639c1ecab1f8b9d8))

## [2.0.0-beta.4](https://github.com/sanity-io/ui/compare/v2.0.0-beta.3...v2.0.0-beta.4) (2023-12-13)

### Bug Fixes

- **menu-button:** close menus containing selected items when re-clicking the menu button ([#1193](https://github.com/sanity-io/ui/issues/1193)) ([7b60c32](https://github.com/sanity-io/ui/commit/7b60c328a1ab00a1637e71de293affef5d4cbb9d))

## [2.0.0-beta.3](https://github.com/sanity-io/ui/compare/v2.0.0-beta.2...v2.0.0-beta.3) (2023-12-11)

### Bug Fixes

- **figma:** export muted bg ([0a3a9e2](https://github.com/sanity-io/ui/commit/0a3a9e286adf6d0af3cc94e3492f997cb1d0e890))
- **kbd:** vertical alignment ([cc8bc61](https://github.com/sanity-io/ui/commit/cc8bc61f8ba35e2954392bdb11e31a76f2493f1e))
- **theme:** improve colors ([6eed99d](https://github.com/sanity-io/ui/commit/6eed99d2af9250b45a1b53624c8f40bcf4a2599f))

## [2.0.0-beta.2](https://github.com/sanity-io/ui/compare/v2.0.0-beta.1...v2.0.0-beta.2) (2023-12-08)

### Features

- **avatar:** implement avatar sizes ([8deb370](https://github.com/sanity-io/ui/commit/8deb3709b9c7f3cdfb66d88a67d7bfacafa4382f))
- **theme:** add avatar size ([9129e6f](https://github.com/sanity-io/ui/commit/9129e6fffab9b3f132ba2ec189d19ae05f47662c))
- **theme:** add label font size ([abb9bb2](https://github.com/sanity-io/ui/commit/abb9bb23a0cbf7326b8ad804f092d3df0c155610))

## [2.0.0-beta.1](https://github.com/sanity-io/ui/compare/v1.9.3...v2.0.0-beta.1) (2023-12-07)

### ⚠ BREAKING CHANGES

- **default-theme:** add support for component-level focus ring configuration (#1140)
- add inter to default (non-code) font stack

### Features

- add `buildTheme` function ([b09226e](https://github.com/sanity-io/ui/commit/b09226e0e7f64b58845370340310d0ce6dcc47e7))
- add inter to default (non-code) font stack ([23baaa6](https://github.com/sanity-io/ui/commit/23baaa660df77c4d30a697fbf67f73bd0ba6c4c0))
- add radius='full' support and supporting stories ([#1150](https://github.com/sanity-io/ui/issues/1150)) ([e9adb5b](https://github.com/sanity-io/ui/commit/e9adb5b38cbba53f0647971ab36677bd5ce223fb))
- allow tooltip arrows to be hidden ([22c6f73](https://github.com/sanity-io/ui/commit/22c6f73a9daa91f5625c8a8b0878e873f1fb975c))
- **animations:** add animations to dialog and tooltips. ([#1187](https://github.com/sanity-io/ui/issues/1187)) ([6cb872f](https://github.com/sanity-io/ui/commit/6cb872fa2bee5cdbe9a7238cf0aac3840057111a))
- **button:** change focus ring width ([#1158](https://github.com/sanity-io/ui/issues/1158)) ([b4b14cc](https://github.com/sanity-io/ui/commit/b4b14ccff3d84e28cc8b24e38cbb17f1e88a8e02))
- **buttons:** add support for width=fill prop ([#1175](https://github.com/sanity-io/ui/issues/1175)) ([a2006cd](https://github.com/sanity-io/ui/commit/a2006cdd9320f43136e2ea7d3724d8ee8fcb50f7))
- **button:** update defaults ([e213d90](https://github.com/sanity-io/ui/commit/e213d902d9b85cf033ceb02737eec6d164f046f5))
- **button:** update styles to match facelift designs ([#1142](https://github.com/sanity-io/ui/issues/1142)) ([836a506](https://github.com/sanity-io/ui/commit/836a5068fcb797bdb67d4b1e846f649be1097ac0)), closes [#1143](https://github.com/sanity-io/ui/issues/1143)
- **cssvars:** replace color theming through styled-components for css vars. ([#1152](https://github.com/sanity-io/ui/issues/1152)) ([bbb78e3](https://github.com/sanity-io/ui/commit/bbb78e31dc416227d9bca32cd56634cc8f54b2da))
- **default-theme:** add support for component-level focus ring configuration ([#1140](https://github.com/sanity-io/ui/issues/1140)) ([eee10a1](https://github.com/sanity-io/ui/commit/eee10a10be014442f11bc2e99ea2ffb7f8fb62bb)), closes [#1141](https://github.com/sanity-io/ui/issues/1141)
- **default-theme:** update color palette ([#1137](https://github.com/sanity-io/ui/issues/1137)) ([e01d0ad](https://github.com/sanity-io/ui/commit/e01d0ad8c2e48ab4fbd0b3e72203d76bc12ba546))
- **dialog:** update styles and add corresponding stories ([#1155](https://github.com/sanity-io/ui/issues/1155)) ([5741633](https://github.com/sanity-io/ui/commit/57416331827e6a570e7347270030d1130cf48b02)), closes [#1156](https://github.com/sanity-io/ui/issues/1156) [#1161](https://github.com/sanity-io/ui/issues/1161)
- **figma:** initialize figma plugin ([c82b4ca](https://github.com/sanity-io/ui/commit/c82b4cab95717804dee311c1c8d28d3d9bda7499))
- force semibold on dialog headers ([6303677](https://github.com/sanity-io/ui/commit/63036774acb882e122e3d188dcd16c13946d0759))
- introduce `'@sanity/ui/theme'` export ([b38f35a](https://github.com/sanity-io/ui/commit/b38f35a174a6226f0be1f5b82c5f4f9c2c5e550b))
- **kbd:** update primitive style, minor storybook cleanup ([#1157](https://github.com/sanity-io/ui/issues/1157)) ([b0a4082](https://github.com/sanity-io/ui/commit/b0a40825ab759a09398e0e4410df0253d61484d6))
- **menu:** update menu and menu items styles ([#1166](https://github.com/sanity-io/ui/issues/1166)) ([c2e5ebc](https://github.com/sanity-io/ui/commit/c2e5ebc8343733b16c5803582530bdda135975db))
- reduce autocomplete radii ([db3484a](https://github.com/sanity-io/ui/commit/db3484ad1ab203cde220016d7fca134eb0ee3fb0))
- reduce default button focus width ([2ff2b63](https://github.com/sanity-io/ui/commit/2ff2b631066b1b10375bb9b312d0378590b7a692))
- remove dialog header + footer borders ([dd826ad](https://github.com/sanity-io/ui/commit/dd826ad0580126e09e0618d17e7c48255b25402f))
- **tab:** update styles and add corresponding stories ([#1159](https://github.com/sanity-io/ui/issues/1159)) ([2988785](https://github.com/sanity-io/ui/commit/2988785981c13f956e528a35036218de4f0bb594))
- **tooltip:** update styles and corresponding stories ([#1160](https://github.com/sanity-io/ui/issues/1160)) ([34bf88d](https://github.com/sanity-io/ui/commit/34bf88dc0192cd70d051998b2a77e17850988fb7))
- tweak default avatar image sizes, fix avatar arrow stacking context ([1c5348d](https://github.com/sanity-io/ui/commit/1c5348de7d3b4d77519e3fea9cb3027a80ff3e83))
- update avatar styles ([#1183](https://github.com/sanity-io/ui/issues/1183)) ([f7d4b94](https://github.com/sanity-io/ui/commit/f7d4b9481fdfd07263ef657c0d61fefb9df24d36))
- update badge background colors ([70b669c](https://github.com/sanity-io/ui/commit/70b669cf566586bd941dce7e037d430e7e4dac13))
- update default avatar sizes ([a288f75](https://github.com/sanity-io/ui/commit/a288f752869beb22330cc67d1bc25487b368d446))
- update KBD styles and default props ([7c837a0](https://github.com/sanity-io/ui/commit/7c837a0bc9bd280ad892381a810eaf8cdb2f31de))
- update select component icon ([7366ef0](https://github.com/sanity-io/ui/commit/7366ef0b9ee775f38364e5d6a14d195369b21d40))
- update toast styles ([0f89cc6](https://github.com/sanity-io/ui/commit/0f89cc643a9cf4ac14954f200dc982862beb8973))
- update various input styles ([#1147](https://github.com/sanity-io/ui/issues/1147)) ([fe53370](https://github.com/sanity-io/ui/commit/fe53370af979225d92a846af0aa2cf4e15645f79)), closes [#1144](https://github.com/sanity-io/ui/issues/1144) [#1145](https://github.com/sanity-io/ui/issues/1145) [#1146](https://github.com/sanity-io/ui/issues/1146)

### Bug Fixes

- add stretch fallbacks on card + selectable button styles, add mozilla fallback ([981194d](https://github.com/sanity-io/ui/commit/981194d2cb22670ab9dbdae88bd23e070b387a80))
- adjust colors ([0e4cabe](https://github.com/sanity-io/ui/commit/0e4cabe6e5b1ee83240e0b530315dfed0efa7aff))
- **avatar:** use label font ([27e655d](https://github.com/sanity-io/ui/commit/27e655d31b7717edffc6026a810ba010f15e2ad7))
- **badge:** set color using variable ([ddeb0d8](https://github.com/sanity-io/ui/commit/ddeb0d8e6a606586ff87ccd746778771a2d8847b))
- **button:** default mode ([e7e3d32](https://github.com/sanity-io/ui/commit/e7e3d3220036ce3430a0efa26e4bdac5a18f867f))
- **button:** render styles ([35e0a91](https://github.com/sanity-io/ui/commit/35e0a91e6ef9e90498ede3aadbb1942d40b48dc1))
- **button:** set vertical alignment to fix unwanted margin ([4d7851f](https://github.com/sanity-io/ui/commit/4d7851f453f8865ce6da3ef0503f71e07e47c759))
- **card:** only set focus ring variable when :focus-visible ([757a0d0](https://github.com/sanity-io/ui/commit/757a0d085914ee3fae4820818c9c68d18990ea78))
- **checkbox:** adjust colors ([7f2e7d3](https://github.com/sanity-io/ui/commit/7f2e7d34c1cc1873e51f0f69747195edaba9e997))
- **core:** improve defaults ([8d4d5d9](https://github.com/sanity-io/ui/commit/8d4d5d96c12c64dfcd64e20a7302d8dca005c73e))
- correctly prefix unstable props ([4e30a56](https://github.com/sanity-io/ui/commit/4e30a562b8fcf2da0e4ef7ac79a4d2f9dbd165d9))
- **deps:** update `@sanity/color` ([185d5a7](https://github.com/sanity-io/ui/commit/185d5a73a77c1cef0566c47d5af961de609a83a5))
- **deps:** update `@sanity/color` ([deeaed1](https://github.com/sanity-io/ui/commit/deeaed1d4df3f3f315997eff19f93e9568f5c029))
- **deps:** upgrade `@sanity/color` ([780ee0b](https://github.com/sanity-io/ui/commit/780ee0b57136710fde928e88eb52d8a822d3c6dd))
- **dialog:** adjust padding ([c4f7858](https://github.com/sanity-io/ui/commit/c4f785824ee4d7214698e3eafac20aa82cd15a2a))
- **dialog:** fix padding ([5ca95c5](https://github.com/sanity-io/ui/commit/5ca95c517a6a849661cbdffe89fd52f512e839d8))
- **dialog:** update dialog design ([#1169](https://github.com/sanity-io/ui/issues/1169)) ([477f495](https://github.com/sanity-io/ui/commit/477f49522f39dcbe00a1b97fb190a17ce268e3aa))
- do not scale icon strokes ([0740c6b](https://github.com/sanity-io/ui/commit/0740c6bf08662c08e4304d9d1e32cbd38a7ae09f))
- **facelift:** add unstableDisableFocusRing prop to text inputs ([#1184](https://github.com/sanity-io/ui/issues/1184)) ([6ded803](https://github.com/sanity-io/ui/commit/6ded803d722a254139edbe92a7c63d6ce72ab2c0))
- **figma:** update plugin ([5229ace](https://github.com/sanity-io/ui/commit/5229ace9cbcc1f7cf1549b273ee75ac71c0687c5))
- **popover:** disable `arrow` by default ([9c1548e](https://github.com/sanity-io/ui/commit/9c1548e2a65b9ddede2f5612669e140a3731e0b7))
- revert changes for css variables ([#1172](https://github.com/sanity-io/ui/issues/1172)) ([7cea0a3](https://github.com/sanity-io/ui/commit/7cea0a335a7427a4ea84801762d56d9008336bc9))
- revert dialog padding, include margins, add hidden close button story ([d0af39d](https://github.com/sanity-io/ui/commit/d0af39d8f3cc4800b578c337849c209b93f9d4bd))
- revert rounded border style in tabs ([a668b11](https://github.com/sanity-io/ui/commit/a668b11311c83dfa956ecd7bec552cd2148621c9))
- simplify dialog header padding ([2c5fee1](https://github.com/sanity-io/ui/commit/2c5fee1e45958c45ba9e4c009ac03ea30276738e))
- **theme:** adjust vertical trimming ([a00a989](https://github.com/sanity-io/ui/commit/a00a989dd95ea63f3486b461320d11ceccb4b594))
- **theme:** improve backwards compatibility ([01da5eb](https://github.com/sanity-io/ui/commit/01da5ebebbfff67d245f496fc000f26e0f97859f))
- **theme:** improve backwards compatibility ([54c80ba](https://github.com/sanity-io/ui/commit/54c80ba53af05e28c855711ce31f2610de5a22f0))
- **theme:** re-introduce base focusRing value and mark as deprecated ([#1162](https://github.com/sanity-io/ui/issues/1162)) ([1fc3106](https://github.com/sanity-io/ui/commit/1fc3106646eac298461e068152fce9514d696786))
- **theme:** support 0 opacity ([ce9929e](https://github.com/sanity-io/ui/commit/ce9929e0d4cf870903a5891e86339d80dd797ddb))
- **tooltip:** disable arrow by default ([fabcbde](https://github.com/sanity-io/ui/commit/fabcbdec3c663a4e9983cf41db094366c9d9ef79))
- **tooltips:** fixes for TooltipDelayGroup, onClose and nested ([#1186](https://github.com/sanity-io/ui/issues/1186)) ([345e887](https://github.com/sanity-io/ui/commit/345e8874f3ecd698ed78b73410af4af53120e2a4))
- **tooltips:** update default fallback placements ([#1185](https://github.com/sanity-io/ui/issues/1185)) ([117fe85](https://github.com/sanity-io/ui/commit/117fe8571fbd45021ff43c2acb78f40c24fe8728))
- **tree:** default font size and padding ([8c279b4](https://github.com/sanity-io/ui/commit/8c279b47cdf16d64a0ab4f70bc6f76233b472b3a))
- tweak default tooltip motion values ([608f66a](https://github.com/sanity-io/ui/commit/608f66adc9044867134fb500ccfaa6be45f18f03))
- update default values for <Badge> ([aaa5708](https://github.com/sanity-io/ui/commit/aaa57082a58e22f97b18ac7c56985b62a7858ac9))
- update default values for <MenuItem>, <TextArea> and <TextInput> ([82dc8d2](https://github.com/sanity-io/ui/commit/82dc8d2840b12bd5fc105bd63533546fff9c098c))
- update legacy focusRing values ([cc1c7be](https://github.com/sanity-io/ui/commit/cc1c7be763f62803b3760dff5fa4c3298a0b6547))
- update types [skip ci] ([4725af4](https://github.com/sanity-io/ui/commit/4725af4b4f571569a89dab38b777850502225203))
- **vars:** minimum implementation for colors legacy support ([#1167](https://github.com/sanity-io/ui/issues/1167)) ([aca0675](https://github.com/sanity-io/ui/commit/aca0675499d01c674d93e984701f6033146d20e3))

## [2.0.0-alpha.37](https://github.com/sanity-io/ui/compare/v2.0.0-alpha.36...v2.0.0-alpha.37) (2023-12-07)

### Bug Fixes

- **theme:** improve backwards compatibility ([aa87abc](https://github.com/sanity-io/ui/commit/aa87abc4e350b3db2906aa9542886a669ab1360d))

## [2.0.0-alpha.36](https://github.com/sanity-io/ui/compare/v2.0.0-alpha.35...v2.0.0-alpha.36) (2023-12-07)

### Bug Fixes

- **theme:** improve backwards compatibility ([bd6b517](https://github.com/sanity-io/ui/commit/bd6b517b723400b9987f34d347b09a3d4154d317))

## [2.0.0-alpha.35](https://github.com/sanity-io/ui/compare/v2.0.0-alpha.34...v2.0.0-alpha.35) (2023-12-07)

### Bug Fixes

- **core:** improve defaults ([58459a7](https://github.com/sanity-io/ui/commit/58459a7c4f8dc60230bae737787eb0d4de2bf417))
- **deps:** update `@sanity/color` ([74181d7](https://github.com/sanity-io/ui/commit/74181d7da01030c9ea56e9ccaf984549e0a4d0d5))
- do not scale icon strokes ([02b31c3](https://github.com/sanity-io/ui/commit/02b31c313867f256ab8f69800d5e6f07291165a6))
- **figma:** update plugin ([4b801d7](https://github.com/sanity-io/ui/commit/4b801d757e0ff05b95d4334414e7ba5cef4e107b))

## [2.0.0-alpha.34](https://github.com/sanity-io/ui/compare/v2.0.0-alpha.33...v2.0.0-alpha.34) (2023-12-06)

### Features

- update KBD styles and default props ([f405b03](https://github.com/sanity-io/ui/commit/f405b031a404aff8a95ce2e96ca56787999ce419))

## [2.0.0-alpha.33](https://github.com/sanity-io/ui/compare/v2.0.0-alpha.32...v2.0.0-alpha.33) (2023-12-05)

### Features

- reduce default button focus width ([3dfd9d9](https://github.com/sanity-io/ui/commit/3dfd9d9d52dac439da935e0c0e60554c76e3c26d))
- update default avatar sizes ([bca18e9](https://github.com/sanity-io/ui/commit/bca18e970d371bcd9effad039273ada6bfba1d4b))

## [2.0.0-alpha.32](https://github.com/sanity-io/ui/compare/v2.0.0-alpha.31...v2.0.0-alpha.32) (2023-11-30)

### Features

- force semibold on dialog headers ([3c56396](https://github.com/sanity-io/ui/commit/3c5639675b81430f52057f1c22c0edab5b820f21))

## [2.0.0-alpha.31](https://github.com/sanity-io/ui/compare/v2.0.0-alpha.30...v2.0.0-alpha.31) (2023-11-30)

### Features

- update select component icon ([39bc446](https://github.com/sanity-io/ui/commit/39bc4465424754e0af3600c736c44e7dc5f19adf))

## [2.0.0-alpha.30](https://github.com/sanity-io/ui/compare/v2.0.0-alpha.29...v2.0.0-alpha.30) (2023-11-30)

### Features

- remove dialog header + footer borders ([fc077a8](https://github.com/sanity-io/ui/commit/fc077a89e0811e53e924a91eb86f506e0c7d8b7f))

## [2.0.0-alpha.29](https://github.com/sanity-io/ui/compare/v2.0.0-alpha.28...v2.0.0-alpha.29) (2023-11-29)

### Bug Fixes

- revert rounded border style in tabs ([f811740](https://github.com/sanity-io/ui/commit/f811740f69e4bfdb62cc55c070eb062a9ec17e7c))
- tweak default tooltip motion values ([6ba3913](https://github.com/sanity-io/ui/commit/6ba39139e1d227c2a8f67d8ea571a1e0abd88c26))
- update legacy focusRing values ([d976c65](https://github.com/sanity-io/ui/commit/d976c65ce876aff0925b728c2e88991aad607213))

## [2.0.0-alpha.28](https://github.com/sanity-io/ui/compare/v2.0.0-alpha.27...v2.0.0-alpha.28) (2023-11-28)

### Bug Fixes

- **deps:** update `@sanity/color` ([6b97f0a](https://github.com/sanity-io/ui/commit/6b97f0a84e0e9eeae493a1819e0784ba42b2461d))

## [2.0.0-alpha.27](https://github.com/sanity-io/ui/compare/v2.0.0-alpha.26...v2.0.0-alpha.27) (2023-11-28)

### Features

- **figma:** initialize figma plugin ([8e82caa](https://github.com/sanity-io/ui/commit/8e82caaf970f5db7d3bd1ef77360cc492613c9ae))
- introduce `'@sanity/ui/theme'` export ([fdc6f71](https://github.com/sanity-io/ui/commit/fdc6f7149a625b4bbe6bd2247368d2c955d45973))

### Bug Fixes

- adjust colors ([d2077c0](https://github.com/sanity-io/ui/commit/d2077c0a570f2860b7fe668e82f6e0ab44f5c7bc))
- **avatar:** use label font ([66e2e70](https://github.com/sanity-io/ui/commit/66e2e704cf6a78b325936b1bbb7cdd5124f67c0d))
- **badge:** set color using variable ([8c2d472](https://github.com/sanity-io/ui/commit/8c2d472064cbfdc89e0317a6f887cb385dadcdbc))
- **button:** default mode ([000d7ed](https://github.com/sanity-io/ui/commit/000d7edf4b0423792170424ac4ef3bc4ed1b7081))
- **button:** render styles ([018d1e5](https://github.com/sanity-io/ui/commit/018d1e5ee90b9d747f16a92d389a40afd371a522))
- **button:** set vertical alignment to fix unwanted margin ([438acd0](https://github.com/sanity-io/ui/commit/438acd0a73e46054bbd6bef02df4bd47ee6fc94c))
- **checkbox:** adjust colors ([9c1941f](https://github.com/sanity-io/ui/commit/9c1941f5a20586572aa859303b0693ec1d82cadd))
- **deps:** upgrade `@sanity/ui-workshop` ([52f6a87](https://github.com/sanity-io/ui/commit/52f6a8736095e1e180072f6438c22cc6f8ad54f2))
- **dialog:** adjust padding ([6fb0828](https://github.com/sanity-io/ui/commit/6fb08288eb26f263477066b24b7d510d819893da))
- **dialog:** fix padding ([02e3377](https://github.com/sanity-io/ui/commit/02e33772284660d4ee43b32e04fd069adad702a9))
- **popover:** disable `arrow` by default ([113e6cf](https://github.com/sanity-io/ui/commit/113e6cf2842bb516c216b4698ae0b6b9fee2407d))
- **tooltip:** disable arrow by default ([1b9fb7f](https://github.com/sanity-io/ui/commit/1b9fb7f31e3885ccc0d776076545174c84c1e6cb))
- **tree:** default font size and padding ([1fb7330](https://github.com/sanity-io/ui/commit/1fb733041ba2e5eb6a899871ede0890fb3f35427))

## [2.0.0-alpha.26](https://github.com/sanity-io/ui/compare/v2.0.0-alpha.25...v2.0.0-alpha.26) (2023-11-22)

### Features

- **animations:** add animations to dialog and tooltips. ([#1187](https://github.com/sanity-io/ui/issues/1187)) ([0e10f43](https://github.com/sanity-io/ui/commit/0e10f43d1128513ef267b25324ef0f9edd1987a4))

## [2.0.0-alpha.25](https://github.com/sanity-io/ui/compare/v2.0.0-alpha.24...v2.0.0-alpha.25) (2023-11-22)

### Bug Fixes

- **tooltips:** update default fallback placements ([#1185](https://github.com/sanity-io/ui/issues/1185)) ([732d3a1](https://github.com/sanity-io/ui/commit/732d3a1a68715edc95e54b87850b6f2548e71755))

## [2.0.0-alpha.24](https://github.com/sanity-io/ui/compare/v2.0.0-alpha.23...v2.0.0-alpha.24) (2023-11-22)

### Bug Fixes

- **tooltips:** fixes for TooltipDelayGroup, onClose and nested ([#1186](https://github.com/sanity-io/ui/issues/1186)) ([843c064](https://github.com/sanity-io/ui/commit/843c0649afcf0c3d011a1a4a1d9f3fceaa544ff2))

## [2.0.0-alpha.23](https://github.com/sanity-io/ui/compare/v2.0.0-alpha.22...v2.0.0-alpha.23) (2023-11-17)

### Features

- tweak default avatar image sizes, fix avatar arrow stacking context ([da5cdca](https://github.com/sanity-io/ui/commit/da5cdca389dab5706e6097f2516aba96e16c4398))

## [2.0.0-alpha.22](https://github.com/sanity-io/ui/compare/v2.0.0-alpha.21...v2.0.0-alpha.22) (2023-11-16)

### Features

- allow tooltip arrows to be hidden ([16d264c](https://github.com/sanity-io/ui/commit/16d264cbdfb0c65a9de2a132b8ab7c8a037c13d5))
- reduce autocomplete radii ([27ca86e](https://github.com/sanity-io/ui/commit/27ca86e700fa3c8eda85ae90b6f33ade8c35b550))
- update badge background colors ([960d1dd](https://github.com/sanity-io/ui/commit/960d1ddf274d1a757526b9779bb20fe9d790c7dc))
- update toast styles ([ce802b8](https://github.com/sanity-io/ui/commit/ce802b86d2a3d240695873b8341b663309fe7445))

## [2.0.0-alpha.21](https://github.com/sanity-io/ui/compare/v2.0.0-alpha.20...v2.0.0-alpha.21) (2023-11-16)

### Bug Fixes

- update tooltip position middleware, close tooltips on click ([#1182](https://github.com/sanity-io/ui/issues/1182)) ([a596700](https://github.com/sanity-io/ui/commit/a596700c668e9270518aa3bb23b46479468db7da))

## [2.0.0-alpha.20](https://github.com/sanity-io/ui/compare/v2.0.0-alpha.19...v2.0.0-alpha.20) (2023-11-14)

### Bug Fixes

- correctly prefix unstable props ([4e07db8](https://github.com/sanity-io/ui/commit/4e07db8bf7f55de693497a98514d3fb651af7164))

## [2.0.0-alpha.19](https://github.com/sanity-io/ui/compare/v2.0.0-alpha.18...v2.0.0-alpha.19) (2023-11-14)

### Bug Fixes

- **facelift:** add unstableDisableFocusRing prop to text inputs ([#1184](https://github.com/sanity-io/ui/issues/1184)) ([a609fb3](https://github.com/sanity-io/ui/commit/a609fb3f3f16a3db44c6f4800533489a56895077))

## [2.0.0-alpha.18](https://github.com/sanity-io/ui/compare/v2.0.0-alpha.17...v2.0.0-alpha.18) (2023-11-14)

### Features

- update avatar styles ([#1183](https://github.com/sanity-io/ui/issues/1183)) ([6a12b88](https://github.com/sanity-io/ui/commit/6a12b8890fa6b361b102b5b8bdaff4ba5e920aad))

## [2.0.0-alpha.17](https://github.com/sanity-io/ui/compare/v2.0.0-alpha.16...v2.0.0-alpha.17) (2023-11-04)

### Bug Fixes

- add stretch fallbacks on card + selectable button styles, add mozilla fallback ([c59c560](https://github.com/sanity-io/ui/commit/c59c560fc56d5b34f649ccdc04df970d0edf520a))

## [2.0.0-alpha.16](https://github.com/sanity-io/ui/compare/v2.0.0-alpha.15...v2.0.0-alpha.16) (2023-11-03)

### Bug Fixes

- revert dialog padding, include margins, add hidden close button story ([84ba800](https://github.com/sanity-io/ui/commit/84ba800772e1470de4c0cd853260c41f836878c8))

## [2.0.0-alpha.15](https://github.com/sanity-io/ui/compare/v2.0.0-alpha.14...v2.0.0-alpha.15) (2023-11-03)

### Bug Fixes

- simplify dialog header padding ([a358ded](https://github.com/sanity-io/ui/commit/a358ded15cf6efc8a1f6e381b2e508bc50891853))

## [2.0.0-alpha.14](https://github.com/sanity-io/ui/compare/v2.0.0-alpha.13...v2.0.0-alpha.14) (2023-11-01)

### Features

- add `buildTheme` function ([ee6043f](https://github.com/sanity-io/ui/commit/ee6043f9d5527516d38c660174baf63bc8f9f069))

### Bug Fixes

- **deps:** upgrade `@sanity/color` ([646633d](https://github.com/sanity-io/ui/commit/646633d17d9088f3f34541ba05228643de8686c0))
- **theme:** support 0 opacity ([c9650ee](https://github.com/sanity-io/ui/commit/c9650eeb76199eb3cfb649b75b2876efad22ff26))

## [2.0.0-alpha.13](https://github.com/sanity-io/ui/compare/v2.0.0-alpha.12...v2.0.0-alpha.13) (2023-10-31)

### Features

- **buttons:** add support for width=fill prop ([#1175](https://github.com/sanity-io/ui/issues/1175)) ([38afa84](https://github.com/sanity-io/ui/commit/38afa8400cf2b4bb0c94405fbf15643abd0a01d2))

## [2.0.0-alpha.12](https://github.com/sanity-io/ui/compare/v2.0.0-alpha.11...v2.0.0-alpha.12) (2023-10-31)

### Reverts

- Revert "build: temporarily skip actions on current node version (21.0.0)" (#1174) ([5e1b141](https://github.com/sanity-io/ui/commit/5e1b141ac8a21565016f975e9f59466e95aeb320)), closes [#1174](https://github.com/sanity-io/ui/issues/1174)

## [2.0.0-alpha.11](https://github.com/sanity-io/ui/compare/v2.0.0-alpha.10...v2.0.0-alpha.11) (2023-10-31)

### Bug Fixes

- revert changes for css variables ([#1172](https://github.com/sanity-io/ui/issues/1172)) ([0a7c597](https://github.com/sanity-io/ui/commit/0a7c597ad16d40cdaf22ceafec8fd3a2ca8170e3))

## [2.0.0-alpha.10](https://github.com/sanity-io/ui/compare/v2.0.0-alpha.9...v2.0.0-alpha.10) (2023-10-25)

### Bug Fixes

- **dialog:** update dialog design ([#1169](https://github.com/sanity-io/ui/issues/1169)) ([a02e15c](https://github.com/sanity-io/ui/commit/a02e15c869143f967db9b2c45c4f3a052bdd8350))

## [2.0.0-alpha.9](https://github.com/sanity-io/ui/compare/v2.0.0-alpha.8...v2.0.0-alpha.9) (2023-10-19)

### Bug Fixes

- update default values for <Badge> ([86fd92b](https://github.com/sanity-io/ui/commit/86fd92bb50bc2bdc23ae3f9812bc23bc08aaeb4a))

## [2.0.0-alpha.8](https://github.com/sanity-io/ui/compare/v2.0.0-alpha.7...v2.0.0-alpha.8) (2023-10-19)

### Bug Fixes

- **vars:** minimum implementation for colors legacy support ([#1167](https://github.com/sanity-io/ui/issues/1167)) ([7cdd0cd](https://github.com/sanity-io/ui/commit/7cdd0cdf3f46cbff14c711e433db8f26e7abfdc3))

## [2.0.0-alpha.7](https://github.com/sanity-io/ui/compare/v2.0.0-alpha.6...v2.0.0-alpha.7) (2023-10-18)

### Features

- **menu:** update menu and menu items styles ([#1166](https://github.com/sanity-io/ui/issues/1166)) ([7269eb9](https://github.com/sanity-io/ui/commit/7269eb9fa976b744b7c444b387c6710b8ba6e919))

## [2.0.0-alpha.6](https://github.com/sanity-io/ui/compare/v2.0.0-alpha.5...v2.0.0-alpha.6) (2023-10-18)

### Features

- **cssvars:** replace color theming through styled-components for css vars. ([#1152](https://github.com/sanity-io/ui/issues/1152)) ([384acf1](https://github.com/sanity-io/ui/commit/384acf10003fc08adad7495531eba1500c145b3d))

## [2.0.0-alpha.5](https://github.com/sanity-io/ui/compare/v2.0.0-alpha.4...v2.0.0-alpha.5) (2023-10-13)

### Bug Fixes

- update default values for <MenuItem>, <TextArea> and <TextInput> ([a133b56](https://github.com/sanity-io/ui/commit/a133b5696cff501c5b0a3bb99cfcc90014695c56))

## [2.0.0-alpha.4](https://github.com/sanity-io/ui/compare/v2.0.0-alpha.3...v2.0.0-alpha.4) (2023-10-11)

### Features

- **dialog:** update styles and add corresponding stories ([#1155](https://github.com/sanity-io/ui/issues/1155)) ([d4d798b](https://github.com/sanity-io/ui/commit/d4d798b23ac35b50ec48e82fdf404e93c33a6bfa)), closes [#1156](https://github.com/sanity-io/ui/issues/1156) [#1161](https://github.com/sanity-io/ui/issues/1161)

## [2.0.0-alpha.3](https://github.com/sanity-io/ui/compare/v2.0.0-alpha.2...v2.0.0-alpha.3) (2023-10-11)

### Bug Fixes

- update types [skip ci] ([7cb1b68](https://github.com/sanity-io/ui/commit/7cb1b686bd8c9d122284d2d84f02528748463242))

## [2.0.0-alpha.2](https://github.com/sanity-io/ui/compare/v2.0.0-alpha.1...v2.0.0-alpha.2) (2023-10-10)

### Bug Fixes

- **theme:** re-introduce base focusRing value and mark as deprecated ([#1162](https://github.com/sanity-io/ui/issues/1162)) ([d38b6b5](https://github.com/sanity-io/ui/commit/d38b6b58b4d20f3a7412a81cb8f83b76f76d413f))

## [2.0.0-alpha.1](https://github.com/sanity-io/ui/compare/v1.8.2...v2.0.0-alpha.1) (2023-10-10)

### ⚠ BREAKING CHANGES

- **default-theme:** add support for component-level focus ring configuration (#1140)
- add inter to default (non-code) font stack

### Features

- add inter to default (non-code) font stack ([877e678](https://github.com/sanity-io/ui/commit/877e678c7b012e08f71263a0dd41e1d89d0d2bb8))
- add radius='full' support and supporting stories ([#1150](https://github.com/sanity-io/ui/issues/1150)) ([a2e93b1](https://github.com/sanity-io/ui/commit/a2e93b1170b4ebc947a4578920a7f4da47a44f7f))
- **button:** change focus ring width ([#1158](https://github.com/sanity-io/ui/issues/1158)) ([59a0222](https://github.com/sanity-io/ui/commit/59a02226556fd0e9ed022f0686bbf2aeadbd191a))
- **button:** update defaults ([116ec82](https://github.com/sanity-io/ui/commit/116ec823452f57b2ffed5855897ba8d7bab49c99))
- **button:** update styles to match facelift designs ([#1142](https://github.com/sanity-io/ui/issues/1142)) ([16644d4](https://github.com/sanity-io/ui/commit/16644d439e3b12108a736764eff9ed44616013f3)), closes [#1143](https://github.com/sanity-io/ui/issues/1143)
- **default-theme:** add support for component-level focus ring configuration ([#1140](https://github.com/sanity-io/ui/issues/1140)) ([8d2038d](https://github.com/sanity-io/ui/commit/8d2038daee1fd4ddd83dc039ad3fbb91a4682e57)), closes [#1141](https://github.com/sanity-io/ui/issues/1141)
- **default-theme:** update color palette ([#1137](https://github.com/sanity-io/ui/issues/1137)) ([b2b442f](https://github.com/sanity-io/ui/commit/b2b442f7e47ca25aaeeaf73df49d2e9dcd15de84))
- **kbd:** update primitive style, minor storybook cleanup ([#1157](https://github.com/sanity-io/ui/issues/1157)) ([3a41561](https://github.com/sanity-io/ui/commit/3a41561665b55b52d6993047ebfadb5d6b467fa9))
- **tab:** update styles and add corresponding stories ([#1159](https://github.com/sanity-io/ui/issues/1159)) ([8a52be0](https://github.com/sanity-io/ui/commit/8a52be0af49103a310990baa0966bbec5455cea6))
- **tooltip:** update styles and corresponding stories ([#1160](https://github.com/sanity-io/ui/issues/1160)) ([c80e3a0](https://github.com/sanity-io/ui/commit/c80e3a05dc55fd3bc2e462a679a07bd64dbe8986))
- update various input styles ([#1147](https://github.com/sanity-io/ui/issues/1147)) ([cdb25e7](https://github.com/sanity-io/ui/commit/cdb25e78cef67330fb3322220347692740237bc1)), closes [#1144](https://github.com/sanity-io/ui/issues/1144) [#1145](https://github.com/sanity-io/ui/issues/1145) [#1146](https://github.com/sanity-io/ui/issues/1146)

## [1.9.3](https://github.com/sanity-io/ui/compare/v1.9.2...v1.9.3) (2023-11-13)

### Bug Fixes

- update tooltip position middleware, close tooltips on click ([#1182](https://github.com/sanity-io/ui/issues/1182)) ([a596700](https://github.com/sanity-io/ui/commit/a596700c668e9270518aa3bb23b46479468db7da))

## [1.9.2](https://github.com/sanity-io/ui/compare/v1.9.1...v1.9.2) (2023-11-10)

### Reverts

- Revert "fix(tooltip): update tooltip position middleware (#1171)" ([ea68fde](https://github.com/sanity-io/ui/commit/ea68fde5ce20b63d05de90a24825b61939922b49)), closes [#1171](https://github.com/sanity-io/ui/issues/1171)

## [1.9.1](https://github.com/sanity-io/ui/compare/v1.9.0...v1.9.1) (2023-11-10)

### Bug Fixes

- **tooltip:** update tooltip position middleware ([#1171](https://github.com/sanity-io/ui/issues/1171)) ([b00957c](https://github.com/sanity-io/ui/commit/b00957c5d1dc23b7e76a217efce28d8da59780b1))

## [1.9.0](https://github.com/sanity-io/ui/compare/v1.8.3...v1.9.0) (2023-11-06)

### Features

- **tooltip:** allows for the tooltip to be dismissed on Escape ([#1134](https://github.com/sanity-io/ui/issues/1134)) ([b6db815](https://github.com/sanity-io/ui/commit/b6db815cf50b9547915ffa6c6e9f3eff689e02b2))

## [1.8.3](https://github.com/sanity-io/ui/compare/v1.8.2...v1.8.3) (2023-10-23)

### Bug Fixes

- add `width: stretch` fallbacks ([1588887](https://github.com/sanity-io/ui/commit/1588887e17a13fb4ae950070e7b89636c1ded5af))

## [1.8.2](https://github.com/sanity-io/ui/compare/v1.8.1...v1.8.2) (2023-09-01)

### Bug Fixes

- **tooltip:** add default fallbackplacements ([#1130](https://github.com/sanity-io/ui/issues/1130)) ([420e3ea](https://github.com/sanity-io/ui/commit/420e3eaca57cd30bb0c417755d0208f5d06e6fe1))

## [1.8.1](https://github.com/sanity-io/ui/compare/v1.8.0...v1.8.1) (2023-08-31)

### Bug Fixes

- **textinput:** correctly center <TextInput> clear button on smaller font sizes ([#1127](https://github.com/sanity-io/ui/issues/1127)) ([8a08209](https://github.com/sanity-io/ui/commit/8a0820927953423dce9971a279bf5762373d2b29))

## [1.8.0](https://github.com/sanity-io/ui/compare/v1.7.12...v1.8.0) (2023-08-31)

### Features

- **tooltip:** adds support for custom delay, standalone and grouped ([#1129](https://github.com/sanity-io/ui/issues/1129)) ([36a2bb0](https://github.com/sanity-io/ui/commit/36a2bb09d16596863ce75bb5623311af8b78e405))

## [1.7.12](https://github.com/sanity-io/ui/compare/v1.7.11...v1.7.12) (2023-08-31)

### Reverts

- Revert "fix: temporarily revert #1119 because of a regression bug" ([d6f1f6d](https://github.com/sanity-io/ui/commit/d6f1f6da6855e496afbf346f51ae19f60a4b1b04)), closes [#1119](https://github.com/sanity-io/ui/issues/1119)

## [1.7.11](https://github.com/sanity-io/ui/compare/v1.7.10...v1.7.11) (2023-08-24)

### Bug Fixes

- temporarily revert [#1119](https://github.com/sanity-io/ui/issues/1119) because of a regression bug ([5478a72](https://github.com/sanity-io/ui/commit/5478a723f846b56c84720048a69a05e6a4bf3064))

## [1.7.10](https://github.com/sanity-io/ui/compare/v1.7.9...v1.7.10) (2023-08-22)

### Bug Fixes

- add `node.module` export condition ([4e4d414](https://github.com/sanity-io/ui/commit/4e4d414c5a3b213fc905faf337bcc9d07bcaf7ad))
- **typings:** handle styled-components v6 type definition changes ([43cc758](https://github.com/sanity-io/ui/commit/43cc75874bdb247c185c095b92d0392bea613605))

## [1.7.9](https://github.com/sanity-io/ui/compare/v1.7.8...v1.7.9) (2023-08-22)

### Bug Fixes

- **deps:** allow `styled-components` v6 ([b6a27da](https://github.com/sanity-io/ui/commit/b6a27da8b4bff038dbf5613ca14891890c867f61))

## [1.7.8](https://github.com/sanity-io/ui/compare/v1.7.7...v1.7.8) (2023-08-16)

### Bug Fixes

- **tooltip:** use floatingStyles to prevent rerenders of tooltip ([#1119](https://github.com/sanity-io/ui/issues/1119)) ([d4c9d69](https://github.com/sanity-io/ui/commit/d4c9d69d173565f0368e214e9f3e75f4802bdfaa))

## [1.7.7](https://github.com/sanity-io/ui/compare/v1.7.6...v1.7.7) (2023-08-14)

### Bug Fixes

- **deps:** Update dependency framer-motion to ^10.15.2 ([#1118](https://github.com/sanity-io/ui/issues/1118)) ([0a1e35b](https://github.com/sanity-io/ui/commit/0a1e35bf4bf2a2ebaf694f73e67c65fe301d2499))

## [1.7.6](https://github.com/sanity-io/ui/compare/v1.7.5...v1.7.6) (2023-08-14)

### Bug Fixes

- add provenance ([74b0c0b](https://github.com/sanity-io/ui/commit/74b0c0b77380bb3c2ab2791cbbad9aa69565739c))
- **components:** add maxwidth to tabs ([#1111](https://github.com/sanity-io/ui/issues/1111)) ([0198d5a](https://github.com/sanity-io/ui/commit/0198d5a4394839999f4d2e1610e2a9cddeefea1e))

## [1.7.5](https://github.com/sanity-io/ui/compare/v1.7.4...v1.7.5) (2023-07-25)

### Bug Fixes

- add provenance ([bdeb189](https://github.com/sanity-io/ui/commit/bdeb189b2b1f7f9d5d4e41b7e10d8a88f9e5451f))

## [1.7.4](https://github.com/sanity-io/ui/compare/v1.7.3...v1.7.4) (2023-07-25)

### Bug Fixes

- **deps:** update non-major ([#1109](https://github.com/sanity-io/ui/issues/1109)) ([28bea27](https://github.com/sanity-io/ui/commit/28bea271e26b3a537e6e14b4c7ae757b315cd392))

## [1.7.3](https://github.com/sanity-io/ui/compare/v1.7.2...v1.7.3) (2023-07-13)

### Bug Fixes

- **menu:** remove focus first item on mouse leave ([dcec93f](https://github.com/sanity-io/ui/commit/dcec93fefa6108274c3dd08a254e4ccbadb9dd5a))

## [1.7.2](https://github.com/sanity-io/ui/compare/v1.7.1...v1.7.2) (2023-07-10)

### Bug Fixes

- allow for enter to close / open items in treeItem ([#1107](https://github.com/sanity-io/ui/issues/1107)) ([aa8e34f](https://github.com/sanity-io/ui/commit/aa8e34fa7d617321a3531ab5a68d506d6854e5ed))

## [1.7.1](https://github.com/sanity-io/ui/compare/v1.7.0...v1.7.1) (2023-07-06)

### Bug Fixes

- issue with tabbing on tree ([#1104](https://github.com/sanity-io/ui/issues/1104)) ([39a6d61](https://github.com/sanity-io/ui/commit/39a6d61ec952af13b15f703ceebd6b14649f6556))

## [1.7.0](https://github.com/sanity-io/ui/compare/v1.6.0...v1.7.0) (2023-06-27)

### Features

- support passing custom component to tree item link ([#1103](https://github.com/sanity-io/ui/issues/1103)) ([217961e](https://github.com/sanity-io/ui/commit/217961e2e4ad6a99f9eba5dc6ca7986abc0d0034))

## [1.6.0](https://github.com/sanity-io/ui/compare/v1.5.0...v1.6.0) (2023-06-12)

### Features

- **popover:** add `floatingBoundary` and `referenceBoundary` props ([ffb8d1d](https://github.com/sanity-io/ui/commit/ffb8d1d2402066c64642eeb6e4a8d623b8d13a23))
- **popover:** add `updateRef` property ([2bf1061](https://github.com/sanity-io/ui/commit/2bf1061757f5d7c57a70206949f78feccddc42c0))

### Bug Fixes

- **deps:** upgrade `@floating-ui/react-dom` ([37814eb](https://github.com/sanity-io/ui/commit/37814eb735347ab5375a1cac53183a4f0c81a51c))
- **popover:** fix width issues ([ba0be52](https://github.com/sanity-io/ui/commit/ba0be524a33beae5a192253b2ba9c3692ae7ca9f))

## [1.5.0](https://github.com/sanity-io/ui/compare/v1.4.0...v1.5.0) (2023-06-08)

### Features

- **menu:** add `onOpen` callback property ([3b25d78](https://github.com/sanity-io/ui/commit/3b25d78c9175cb57aebf4eef3048906cbdf04e56))

## [1.3.4](https://github.com/sanity-io/ui/compare/v1.3.3...v1.3.4) (2023-06-08)

### Bug Fixes

- **deps:** update dependencies ([0e33b90](https://github.com/sanity-io/ui/commit/0e33b90cbaf53e7078ef20693e79dde34d74dccb))

## [1.3.3](https://github.com/sanity-io/ui/compare/v1.3.2...v1.3.3) (2023-05-04)

### Bug Fixes

- avoid scroll on `overflow: hidden` ([#1098](https://github.com/sanity-io/ui/issues/1098)) ([5b778da](https://github.com/sanity-io/ui/commit/5b778da0660d4de0d44e09fcd222dbb60695f97e))

## [1.3.2](https://github.com/sanity-io/ui/compare/v1.3.1...v1.3.2) (2023-04-14)

### Bug Fixes

- **deps:** update dependency framer-motion to v10 ([#1075](https://github.com/sanity-io/ui/issues/1075)) ([0a98681](https://github.com/sanity-io/ui/commit/0a98681c4b8461068899cd286c6b299e38cdc6a5))

## [1.3.1](https://github.com/sanity-io/ui/compare/v1.3.0...v1.3.1) (2023-03-31)

### Bug Fixes

- add `typeof window` guard to ResizeObserver ([6e84577](https://github.com/sanity-io/ui/commit/6e84577f7e1b6eb073b3806cb87f66481f9bf1c2))

## [1.3.0](https://github.com/sanity-io/ui/compare/v1.2.5...v1.3.0) (2023-02-27)

### Features

- allow hovered styles to be applied via the `data-hovered` attr ([#1073](https://github.com/sanity-io/ui/issues/1073)) ([f6ef012](https://github.com/sanity-io/ui/commit/f6ef0123ace965cb47a596f4b8f9c5f80050c095))

### Bug Fixes

- re-pin `@floating-ui/react-dom` to `1.1.1` ([#1076](https://github.com/sanity-io/ui/issues/1076)) ([9b86bd6](https://github.com/sanity-io/ui/commit/9b86bd6f19b2cd330b40afaaa51a9ef763ca33a9))

## [1.2.5](https://github.com/sanity-io/ui/compare/v1.2.4...v1.2.5) (2023-02-20)

### Bug Fixes

- **deps:** update dependencies ([56320c6](https://github.com/sanity-io/ui/commit/56320c6e255f748085b42f2584f7b9ea592e4411))

## [1.2.4](https://github.com/sanity-io/ui/compare/v1.2.3...v1.2.4) (2023-02-14)

### Bug Fixes

- **deps:** update dependency @sanity/color to ^2.2.3 ([#1070](https://github.com/sanity-io/ui/issues/1070)) ([fec31f8](https://github.com/sanity-io/ui/commit/fec31f8804a687c46ab5ca921ac10a26f4955dd8))

## [1.2.3](https://github.com/sanity-io/ui/compare/v1.2.2...v1.2.3) (2023-02-14)

### Bug Fixes

- **deps:** update dependencies (non-major) ([#1067](https://github.com/sanity-io/ui/issues/1067)) ([7f2193d](https://github.com/sanity-io/ui/commit/7f2193d12669be547cb5945a240b2680c9fad04f))

## [1.2.2](https://github.com/sanity-io/ui/compare/v1.2.1...v1.2.2) (2023-02-02)

### Bug Fixes

- **deps:** update dependency framer-motion to ^9.0.1 ([#1062](https://github.com/sanity-io/ui/issues/1062)) ([382a204](https://github.com/sanity-io/ui/commit/382a204e31e0c7bf95d1632a94d6fc029cc09720))

## [1.2.1](https://github.com/sanity-io/ui/compare/v1.2.0...v1.2.1) (2023-02-02)

### Bug Fixes

- **deps:** update dependencies (non-major) ([#1042](https://github.com/sanity-io/ui/issues/1042)) ([51eb5ff](https://github.com/sanity-io/ui/commit/51eb5ff0ae8e126e574912613e7d2a2405163819))
- **deps:** update dependency framer-motion to v9 ([#1056](https://github.com/sanity-io/ui/issues/1056)) ([50bb1c5](https://github.com/sanity-io/ui/commit/50bb1c524c132146d6302d7ac847744de16a45e5))

## [1.2.0](https://github.com/sanity-io/ui/compare/v1.1.0...v1.2.0) (2023-01-26)

### Features

- dialog and layer improvements ([#1052](https://github.com/sanity-io/ui/issues/1052)) ([392e1a0](https://github.com/sanity-io/ui/commit/392e1a0c8e6726f297d254a3de49d2ac2db169c6))

## [1.1.0](https://github.com/sanity-io/ui/compare/v1.0.15...v1.1.0) (2023-01-24)

### Features

- add `usePrefersReducedMotion` hook ([d6f6c35](https://github.com/sanity-io/ui/commit/d6f6c356662edec0396d2b065323a1ef7968a788))

## [1.0.15](https://github.com/sanity-io/ui/compare/v1.0.14...v1.0.15) (2023-01-24)

### Bug Fixes

- **deps:** update dependencies ([5d38821](https://github.com/sanity-io/ui/commit/5d3882113cc2342a7fcc74cdbaafa7d04fe2cf3d))

## [1.0.14](https://github.com/sanity-io/ui/compare/v1.0.13...v1.0.14) (2023-01-13)

### Bug Fixes

- **deps:** pin `@floating-ui/react-dom` to `1.1.1` ([1eb56ef](https://github.com/sanity-io/ui/commit/1eb56ef3411cc72ae9096aa3a20c3e5cc7b76602))

## [1.0.13](https://github.com/sanity-io/ui/compare/v1.0.12...v1.0.13) (2023-01-13)

### Bug Fixes

- **deps:** update dependencies ([7c08eb9](https://github.com/sanity-io/ui/commit/7c08eb95c5bf7f589cac5e0daf387b1543276f5b))

## [1.0.12](https://github.com/sanity-io/ui/compare/v1.0.11...v1.0.12) (2023-01-04)

### Bug Fixes

- **deps:** update dependencies ([3576d2a](https://github.com/sanity-io/ui/commit/3576d2a21c20246eb27b314b4683e594399027f8))

## [1.0.11](https://github.com/sanity-io/ui/compare/v1.0.10...v1.0.11) (2023-01-03)

### Bug Fixes

- **build:** sort export properties ([d524bf8](https://github.com/sanity-io/ui/commit/d524bf83c3c78c9fc87a859d60d4589c6964c1c8))

## [1.0.10](https://github.com/sanity-io/ui/compare/v1.0.9...v1.0.10) (2023-01-03)

### Bug Fixes

- **deps:** update dependencies ([840d9d5](https://github.com/sanity-io/ui/commit/840d9d53f81d46a9c00badc34d6c8f5976a13016))
- **deps:** upgrade to `framer-motion@8` ([7f9711a](https://github.com/sanity-io/ui/commit/7f9711a8d9e54969a15a4876d12a38b90eaa162d))

## [1.0.9](https://github.com/sanity-io/ui/compare/v1.0.8...v1.0.9) (2023-01-02)

### Bug Fixes

- **build:** provide Node ESM wrapper ([645360b](https://github.com/sanity-io/ui/commit/645360b96e19acf9dc2a68e61d5ba4a2d0ca4ba7))

## [1.0.8](https://github.com/sanity-io/ui/compare/v1.0.7...v1.0.8) (2023-01-02)

### Bug Fixes

- **deps:** update dependency framer-motion to v8 ([#1030](https://github.com/sanity-io/ui/issues/1030)) ([6b169ae](https://github.com/sanity-io/ui/commit/6b169ae244a5a860a838de9c503426e8341ba787))
- full SSR hydration support ([#1023](https://github.com/sanity-io/ui/issues/1023)) ([6225ece](https://github.com/sanity-io/ui/commit/6225ece6e46f3df49c0ed8e0077bad4c90651e92))

## [1.0.7](https://github.com/sanity-io/ui/compare/v1.0.6...v1.0.7) (2023-01-02)

### Bug Fixes

- **build:** remove `"type": "commonjs"` for Next.js support ([aa51484](https://github.com/sanity-io/ui/commit/aa5148471754b5f336d4c46e1ae6ad99eda11617))
- **deps:** update depdendencies ([ca85065](https://github.com/sanity-io/ui/commit/ca85065e4ea1f913214e2611b2a81c73a875233e))

## [1.0.6](https://github.com/sanity-io/ui/compare/v1.0.5...v1.0.6) (2022-12-28)

### Bug Fixes

- **deps:** upgrade to `@sanity/pkg-utils@2` ([34f62fe](https://github.com/sanity-io/ui/commit/34f62fef6128001bdb49284b9cd280f6a1307a36))

## [1.0.5](https://github.com/sanity-io/ui/compare/v1.0.4...v1.0.5) (2022-12-27)

### Bug Fixes

- **deps:** update dependency @floating-ui/react-dom to ^1.1.0 ([#1034](https://github.com/sanity-io/ui/issues/1034)) ([238ecd1](https://github.com/sanity-io/ui/commit/238ecd172131691c0d80bdc5bc99ff8973da8f20))

## [1.0.4](https://github.com/sanity-io/ui/compare/v1.0.3...v1.0.4) (2022-12-21)

### Bug Fixes

- apply display: inline to SVGs to be tailwind compatible ([#1022](https://github.com/sanity-io/ui/issues/1022)) ([efbb6ae](https://github.com/sanity-io/ui/commit/efbb6ae201657b1cae1235137f1e2ddb00cd3513))

## [1.0.2](https://github.com/sanity-io/ui/compare/v1.0.1...v1.0.2) (2022-12-16)

### Bug Fixes

- **deps:** update dependencies ([0dc228d](https://github.com/sanity-io/ui/commit/0dc228d8406b26f0cb1d7e5a9944395b6f252103))

## [1.0.1](https://github.com/sanity-io/ui/compare/v1.0.0...v1.0.1) (2022-12-06)

### Bug Fixes

- **a11y:** add `aria-label` to `TextInput` clear button ([#1020](https://github.com/sanity-io/ui/issues/1020)) ([f226821](https://github.com/sanity-io/ui/commit/f2268212ae8a3e8d87388ee57a56087f1974121d))

## 1.0.0 (2022-11-24)

### ⚠ BREAKING CHANGES

- **ui:** remove deprecated popover props
- **ui:** migrate from `react-popper` to `@floating-ui/react-dom`

### Features

- improve read-only states ([8a4a5ef](https://github.com/sanity-io/ui/commit/8a4a5effc4f8acdcbca99f771e364f95479163df))
- react `18` ([#990](https://github.com/sanity-io/ui/issues/990)) ([8d17405](https://github.com/sanity-io/ui/commit/8d17405e8db09bd21e794b4800af962fcece0204))
- support `'color'` type in `TextInput` component ([21b9e95](https://github.com/sanity-io/ui/commit/21b9e95bd004f96d94044a70c070514f54855d1c))
- **tsdoc-to-portable-text:** initialize `@sanity/tsdoc-to-portable-text` ([68b130d](https://github.com/sanity-io/ui/commit/68b130d865b056be6982b2e90d826487cdfb67e6))
- **ui:** add `__unstable_disableRestoreFocusOnClose` property to `MenuButton` (beta) ([9376241](https://github.com/sanity-io/ui/commit/937624116ba2e62c3d6806c80b860cda98ccac05))
- **ui:** add `Breadcrumbs` component ([1896fe7](https://github.com/sanity-io/ui/commit/1896fe7e0fa9aa18287b8fb4b66dc58144eb8a43))
- **ui:** add `color.input.readOnly` theme value ([a58a503](https://github.com/sanity-io/ui/commit/a58a503ea3776cdcd3f228acfdac5d389d252cbb))
- **ui:** add `data-ui` attribute on `Layer` ([c962766](https://github.com/sanity-io/ui/commit/c962766481ba4e1016b62c7704ac23c7eeefe9ea))
- **ui:** add `gap` property to `Flex` ([264705a](https://github.com/sanity-io/ui/commit/264705ac55b151879ff72996117edd3a054b3673))
- **ui:** add `icon` and `space` properties to `MenuGroup` ([7cf2830](https://github.com/sanity-io/ui/commit/7cf28309e2c710aa255c680a120fca2a9a4bfc92))
- **ui:** add `listBox` and `renderPopover` properties to `Autocomplete` ([bfddeeb](https://github.com/sanity-io/ui/commit/bfddeebe1b402bc1c517db3ccf8254d58bec8cad))
- **ui:** add `padding` property to tooltip ([964c251](https://github.com/sanity-io/ui/commit/964c251c159023795972fc4c2e88f96fe83ada57))
- **ui:** add `pressed` property ([7def820](https://github.com/sanity-io/ui/commit/7def8205ce77e9cd1f7610b2ee30fac37ce93164))
- **ui:** add `rgbToHsl` function ([@internal](https://github.com/internal)) ([31ea14b](https://github.com/sanity-io/ui/commit/31ea14bc65f6136aaedfa836a066e65f20c456c3))
- **ui:** add `scheme` property to `Tooltip` ([0b6fda2](https://github.com/sanity-io/ui/commit/0b6fda2fa6ea34db9b3e0ef23db1744c5caf70e9))
- **ui:** add `textAlign` property to `Button` ([a9358b0](https://github.com/sanity-io/ui/commit/a9358b029d9455502949d73409efd64ea6e0cabc))
- **ui:** add `ThemeLayer` type and property ([d242594](https://github.com/sanity-io/ui/commit/d242594fb494c30ac22153db37777cdfa854163c))
- **ui:** add `useArrayProp` and `useElementSize` hooks ([@beta](https://github.com/beta)) ([e0ee6e2](https://github.com/sanity-io/ui/commit/e0ee6e2e809f4c269c313be2e6ea807fc5b9e22c))
- **ui:** add `useArrayProp` and `useElementSize` hooks ([@beta](https://github.com/beta)) ([bce7a4b](https://github.com/sanity-io/ui/commit/bce7a4be3250d87cbfae8df0122aafa20c0bc1af))
- **ui:** add `useElementRect` hook ([2d94218](https://github.com/sanity-io/ui/commit/2d94218107736fb4949a07f7b84910f65ef991bf))
- **ui:** add `useUnique` hook (internal) ([d9223f5](https://github.com/sanity-io/ui/commit/d9223f50e47aeecdebc0343f6e2ffca61bebd5e0))
- **ui:** add `VirtualList` ([7e1d7d2](https://github.com/sanity-io/ui/commit/7e1d7d2e461e62b767c7975c7542358b03b308e7))
- **ui:** add event handlers to `renderPopover` props ([3d20ae5](https://github.com/sanity-io/ui/commit/3d20ae593927ea3f51dfff98dcc08684fe105b95))
- **ui:** add onClose property to `MenuButton` ([b4a400e](https://github.com/sanity-io/ui/commit/b4a400e2e4af2bb3531881723f3f24a13b55924d))
- **ui:** add option to hide `Dialog` close button ([#871](https://github.com/sanity-io/ui/issues/871)) ([7e8d0e4](https://github.com/sanity-io/ui/commit/7e8d0e44e0fcd32d46682ffa6929320ad943356d))
- **ui:** cap overflowing text in `MenuButton` with ellipsis ([73c9368](https://github.com/sanity-io/ui/commit/73c9368b50d73ceca5c82459b853c68c6948fafe))
- **ui:** deprecate `boundaryElement` property on `PortalProvider` ([18e347b](https://github.com/sanity-io/ui/commit/18e347bf224ea993582c39da573242ccbc27e109))
- **ui:** export `rem` as part of the public API ([0a20dce](https://github.com/sanity-io/ui/commit/0a20dce9094c027498bbfcac83d636d7ce5a4e72))
- **ui:** export `SelectableTone` type ([9b38800](https://github.com/sanity-io/ui/commit/9b388005284f327d483e24bccc2e061010e84a30))
- **ui:** implement `Inline` using `Flex` ([a963765](https://github.com/sanity-io/ui/commit/a963765164402f617e61be61d9ab8b6eab743280))
- **ui:** implement `Stack` using `Flex` ([e3df327](https://github.com/sanity-io/ui/commit/e3df327216c12796c35793f783a9982cc99374c4))
- **ui:** impove theme colors ([0d47c84](https://github.com/sanity-io/ui/commit/0d47c84c9b78e42aea656cfa89126378b63f8603))
- **ui:** improve `SrOnly` typings ([da2c025](https://github.com/sanity-io/ui/commit/da2c0251932d6f66d1455cb0a6e2cfdd79e45d9b))
- **ui:** improve base styles of `Box` ([2dee33d](https://github.com/sanity-io/ui/commit/2dee33d2a26588587c294c456526a36bbfb31901))
- **ui:** improve disabled placeholder color ([fb48edf](https://github.com/sanity-io/ui/commit/fb48edf7c771ec423b1c2d243693d4af8f8b552d))
- **ui:** improve link styling ([03ddef3](https://github.com/sanity-io/ui/commit/03ddef3ad0ddb1917f7fccc481312fbfc8f35c4f))
- **ui:** improve menu focus behavior ([fa3faf0](https://github.com/sanity-io/ui/commit/fa3faf08665a8994ef8d71023130b26e32acec3e))
- **ui:** improve sizing of custom icons ([2227635](https://github.com/sanity-io/ui/commit/22276357bc6991ec46db00a1bec0481d9e62d4be))
- **ui:** optically align text ([9f1b902](https://github.com/sanity-io/ui/commit/9f1b9023003c7f3c7e22d469ece193ad976afbae))
- **ui:** render focus ring on interactive `Card` primitives ([ded1282](https://github.com/sanity-io/ui/commit/ded12825eaefcfed649da3d886030fee52bdffd5))
- **ui:** skeleton components ([#833](https://github.com/sanity-io/ui/issues/833)) ([bad014f](https://github.com/sanity-io/ui/commit/bad014fa834da4d97640e2a3e0204d8ed1067cd6))
- **ui:** support `auto` and `initial` flex values ([38f3d50](https://github.com/sanity-io/ui/commit/38f3d502483a748505b33a920204b2616dd640f6))
- **ui:** support `flex="none"` ([03387ad](https://github.com/sanity-io/ui/commit/03387ade7827d940344a3251c5aee2ac9b2f173c))
- **ui:** support `muted` property on `TreeItem` ([d87322b](https://github.com/sanity-io/ui/commit/d87322b4e774bef5ebf353530913239986562653))
- **ui:** support checkered cards (beta) ([e195bbb](https://github.com/sanity-io/ui/commit/e195bbbf7f7b80e261c4b603700bbd23f2dec724))
- **ui:** support empty tab list children ([7efb8dd](https://github.com/sanity-io/ui/commit/7efb8dd3ce10969493fb7f72d623d3968ccffcd6))
- **ui:** support named portals (beta) ([e06115a](https://github.com/sanity-io/ui/commit/e06115a156ab7f11f2bd0ac8fbc8b054ac41089b))
- **ui:** support nested theme providers ([e63da17](https://github.com/sanity-io/ui/commit/e63da17a21b7077060e026ad0fd208a3d28f97a0))
- **ui:** use `zOffset` as defined in theme ([d474ec4](https://github.com/sanity-io/ui/commit/d474ec4da058ef46b1079d8f234a29f1cbb24c02))
- **ui:** use default cursor on Badge ([91d9ba2](https://github.com/sanity-io/ui/commit/91d9ba218945538b16fbb86622a6eb3a21c86cd7))

### Bug Fixes

- arcade crash issue ([dc21227](https://github.com/sanity-io/ui/commit/dc21227781a0092c669b52cf90e9049eba606d17))
- bug in `useClickOutside` ([d8cbc57](https://github.com/sanity-io/ui/commit/d8cbc5766fff9bacbcb218d80543ab69bffd981c))
- **deps:** update dependencies ([74b8e06](https://github.com/sanity-io/ui/commit/74b8e067d1d45a0266109d35c5e6997808e34a88))
- **deps:** upgrade dependencies ([6aec461](https://github.com/sanity-io/ui/commit/6aec461a8280872fb10aaefdfd8c971b87dd7312))
- disabled inputs clear button and open button in restricted mode ([39bcb1c](https://github.com/sanity-io/ui/commit/39bcb1c35c366f8405c80a2bc4f3caf12dd66485))
- Fixes a specific linux font selection issue in firefox ([1afbfd3](https://github.com/sanity-io/ui/commit/1afbfd37786a1a7b3f4c9d1469b2e518c7f6c197))
- **MenuItem:** add data-disabled to MenuItem when it is disabled ([#971](https://github.com/sanity-io/ui/issues/971)) ([8046f0b](https://github.com/sanity-io/ui/commit/8046f0b414916de9e39de77c03d85ccddf8ca7d1))
- replace `ComponentType` with `ElementType` ([82e5250](https://github.com/sanity-io/ui/commit/82e52500f2d4527f78aae30758bbe99f61806df0))
- revert `"files"` change ([823abb1](https://github.com/sanity-io/ui/commit/823abb1bc9b1f4011d405eeac64b9e217e352908))
- **ui:** add deprecated menu handlers for backwards-compatibility ([4b9f757](https://github.com/sanity-io/ui/commit/4b9f7570cb9c807c106bd29f279aa2f88299a086))
- **ui:** add missing `data-scheme` property ([0078e5e](https://github.com/sanity-io/ui/commit/0078e5e21afb41f6d6f6bc76d5f642ad97d7e2bb))
- **ui:** add space between text and icon ([d17e81d](https://github.com/sanity-io/ui/commit/d17e81da84d94a5e16cd3d76e8700c2d688f3ef2))
- **ui:** avoid dispatching when unchanged ([bdbe140](https://github.com/sanity-io/ui/commit/bdbe1407eb487570b93f67ba8a29061de1293c6d))
- **ui:** call `forceUpdate` in the next tick ([6bd7735](https://github.com/sanity-io/ui/commit/6bd77350786de84984e501127e018098fd2d54ed))
- **ui:** catch error when force updating tooltip popper ([5d55f3a](https://github.com/sanity-io/ui/commit/5d55f3a2f7c5387cfe8bf8159560817ca000128f))
- **ui:** check if error.message is a string before rendering ([#975](https://github.com/sanity-io/ui/issues/975)) ([ff24a0c](https://github.com/sanity-io/ui/commit/ff24a0cbce38055fea3f8958bea779c35779a7ba))
- **ui:** close tooltip when disabling or removing `content` ([e77cbec](https://github.com/sanity-io/ui/commit/e77cbec6362c376fb2565937ba536ae3b22ff223))
- **ui:** disable `altAxis` when combined with ([06a395c](https://github.com/sanity-io/ui/commit/06a395c900eb89865dcd6d4aa831c703b2ad0b48))
- **ui:** disable `width` when `matchReferenceWidth` prop is true ([3a6fd1e](https://github.com/sanity-io/ui/commit/3a6fd1ea5af4e63f8ef36f4688a1a7b9235692a7))
- **ui:** double-check whether the mouse is outside of reference ([090bb17](https://github.com/sanity-io/ui/commit/090bb17c91cac1d2d7e7480a60ccef198445b605))
- **ui:** export `ThemeLayer` interface ([c583ae2](https://github.com/sanity-io/ui/commit/c583ae243f77d9391fa2a1c1fe3bb31678e47156))
- **ui:** fix `as` property typings ([8f07087](https://github.com/sanity-io/ui/commit/8f07087ceccdefbaf5f4ce2762d940c2101ed640))
- **ui:** fix `label` property type of `Tab` ([1fdc88d](https://github.com/sanity-io/ui/commit/1fdc88ddb6c3542314d1734564e89b87b64772a1))
- **ui:** fix `TextInput` theme issue ([a2cc9af](https://github.com/sanity-io/ui/commit/a2cc9af4faf0719070cf29e8708238b91002fd23))
- **ui:** fix issue with text input border property ([b56a0c3](https://github.com/sanity-io/ui/commit/b56a0c35a2d9b0acf7fba4c8a3133aa675ca86a5))
- **ui:** fix issues with `size` middleware ([278a1d7](https://github.com/sanity-io/ui/commit/278a1d7b96792388ea97c43ab6bc240b45fd85e9))
- **ui:** fix menu helper ([bd223ed](https://github.com/sanity-io/ui/commit/bd223ed4770c6affbb875b54148a9adabba1973b))
- **ui:** fix monospace font in studio theme ([71ae4b3](https://github.com/sanity-io/ui/commit/71ae4b34efd0032af1f3a0b3c9645715201faefa))
- **ui:** fix popover behavior (Safari) ([aef5cbe](https://github.com/sanity-io/ui/commit/aef5cbe74ce334d7d0ae36a5867bf7aa63f6951a))
- **ui:** fix tone of prefix and suffix ([0dfdb3a](https://github.com/sanity-io/ui/commit/0dfdb3a670ca67db7c32d6003666835581b3562a))
- **ui:** fix typing issue after upgrade ([9c91963](https://github.com/sanity-io/ui/commit/9c919636153db569986986f92d91aabacedc8c3d))
- **ui:** focus the first focusable element in dialogs ([55555e4](https://github.com/sanity-io/ui/commit/55555e4151d5f88ea895d80fb0105d95e93046d1))
- **ui:** hide dialog header in certain situations ([182a5ed](https://github.com/sanity-io/ui/commit/182a5eda82c31291fece6dc19b51717434158499))
- **ui:** hide popover when reference is out of view ([a8c54ee](https://github.com/sanity-io/ui/commit/a8c54ee5fa9fbf15306e2bf19e4727f7e85d50e3))
- **ui:** improve `Autocomplete` open button padding ([2fcb89b](https://github.com/sanity-io/ui/commit/2fcb89b6a072046abacef5322d855367eda0be5e))
- **ui:** improve `constrainSize` behavior ([a8c0ac2](https://github.com/sanity-io/ui/commit/a8c0ac254e8c7c82ee1ef2c23ee47eff14241831))
- **ui:** improve `TextInput` clear button ([784a14e](https://github.com/sanity-io/ui/commit/784a14e87cfa421e308d43aef2c0c1ee530cd203))
- **ui:** improve dark mode shadow colors ([e217b96](https://github.com/sanity-io/ui/commit/e217b9691164f36126e3dc5d95f50b327cdc0a75))
- **ui:** improve placeholder color in read-only inputs ([98064be](https://github.com/sanity-io/ui/commit/98064be69e38b2d7fb065f5a7abded19a1c71e10))
- **ui:** improve popover behavior ([ed0460a](https://github.com/sanity-io/ui/commit/ed0460a9f1e6751c0f2a57ffac1704ec212492c2))
- **ui:** improve props and ref typings ([1444a03](https://github.com/sanity-io/ui/commit/1444a03ddf091e01bfd26fafc1a92552073d7c48))
- **ui:** improve typings of `ButtonProps` ([4b8a26e](https://github.com/sanity-io/ui/commit/4b8a26ea59ac8e3c79530193e0926c12c195cdb7))
- **ui:** improve typings of `SpinnerProps` ([0373075](https://github.com/sanity-io/ui/commit/03730759ef993ee91e5cb444fa20796a4eccf315))
- **ui:** increase specificity to avoid unwanted overrides ([79f765d](https://github.com/sanity-io/ui/commit/79f765d8349c5e362d7ab64b617644e2863000dd))
- **ui:** inherit tone for `Popover` ([eac8845](https://github.com/sanity-io/ui/commit/eac8845b395e2b063742664eb9fb6f5b49989667))
- **ui:** inherit tone in clear button ([5964869](https://github.com/sanity-io/ui/commit/5964869d4bbcf70489655d6fb6ac1aad740a296d))
- **ui:** make `color.selectable` optional for backwards compatibility ([af1d0f3](https://github.com/sanity-io/ui/commit/af1d0f3a895706abcf27ff0aa41f82cfcb6b67af))
- **ui:** make `padding` work for `Button` with `children` ([661ee8f](https://github.com/sanity-io/ui/commit/661ee8fec17bc3b3aa84908ea64c92965aeff470))
- **ui:** make `padding` work for `MenuItem` with `children` ([714d2bc](https://github.com/sanity-io/ui/commit/714d2bc17098453eb140093155471f0f631e1924))
- **ui:** make `skeleton` theme optional for backwards compatibility ([923cb47](https://github.com/sanity-io/ui/commit/923cb473de4148596befb8e39dcb6e6b9379f507))
- **ui:** make sure click events propagate ([ebc6589](https://github.com/sanity-io/ui/commit/ebc658960bdb1465f8e621c9d66046cc5e45fb62))
- **ui:** only publish media index on match ([4c6a13d](https://github.com/sanity-io/ui/commit/4c6a13da6d9175661c5338a9ca329050ec0bf19d))
- **ui:** only render button icon and text when `children` is not provided ([9586280](https://github.com/sanity-io/ui/commit/9586280dc9a45ea1ae1bf3d17125099f72819ba3))
- **ui:** pass remaining props to `<ol>` in `Breadcrumbs` ([13ed7fe](https://github.com/sanity-io/ui/commit/13ed7feebc5e3d9d7abf060974ebdfe012a5be86))
- **ui:** prevent update loops in React v18 ([7c71569](https://github.com/sanity-io/ui/commit/7c71569c52dea82b6a35ad25f8d20745f758127a))
- **ui:** revert `Inline` and `Stack` ([6a65eb8](https://github.com/sanity-io/ui/commit/6a65eb8472b304bbd97dcb35ca0cba1c7663a1ef))
- **ui:** revert breaking change ([efa999c](https://github.com/sanity-io/ui/commit/efa999cb59affd3cd98be7f70ab618e3001c81dc))
- **ui:** set `color-scheme` ([0c15c7d](https://github.com/sanity-io/ui/commit/0c15c7d2f1e062528c616943dba64b38cb20d6ef))
- **ui:** set initial state of `usePrefersDark` ([67dd8d8](https://github.com/sanity-io/ui/commit/67dd8d8313ea504c498aa930cc171f3b073a28a4))
- **ui:** set max-width to popover element ([28b6797](https://github.com/sanity-io/ui/commit/28b6797d5ae307bf4883ab0e6a3613b81a232fbf))
- **ui:** support empty string as `value` property ([5efc0f9](https://github.com/sanity-io/ui/commit/5efc0f95de196c02d9802d4489187f462ce93a3d))
- **ui:** typings of tree components ([a0ac67a](https://github.com/sanity-io/ui/commit/a0ac67a1d204c8aa9c23964d6526b74d6d56e7a4))
- **ui:** use `ref` argument in `AvatarCounter` ([7f56a6e](https://github.com/sanity-io/ui/commit/7f56a6e42e676e00abaf470bc4d496de2ebe02fa))
- **ui:** use `umbra` for backdrop color ([bc9dd40](https://github.com/sanity-io/ui/commit/bc9dd40e971760b995d3f273fdcb0b9bdc4f734d))
- **ui:** use correct type of ref object in `Tree` ([7c9b9c9](https://github.com/sanity-io/ui/commit/7c9b9c95fbb8ca71de96291bde8304d695b0a8c9))

### Code Refactoring

- **ui:** migrate from `react-popper` to `@floating-ui/react-dom` ([6f74a82](https://github.com/sanity-io/ui/commit/6f74a82f1d01df463140b4f84a83a03abcd01cc9))
- **ui:** remove deprecated popover props ([8bf7722](https://github.com/sanity-io/ui/commit/8bf7722fe99edd445b6e2cc7d9297ab434b056c4))

## [1.0.0-beta.35](https://github.com/sanity-io/ui/compare/v1.0.0-beta.34...v1.0.0-beta.35) (2022-11-24)

### Bug Fixes

- **deps:** update dependencies ([74b8e06](https://github.com/sanity-io/ui/commit/74b8e067d1d45a0266109d35c5e6997808e34a88))

## [1.0.0-beta.34](https://github.com/sanity-io/ui/compare/v1.0.0-beta.33...v1.0.0-beta.34) (2022-11-24)

### Bug Fixes

- **deps:** upgrade dependencies ([6aec461](https://github.com/sanity-io/ui/commit/6aec461a8280872fb10aaefdfd8c971b87dd7312))

## [1.0.0-beta.33](https://github.com/sanity-io/ui/compare/v1.0.0-beta.32...v1.0.0-beta.33) (2022-11-24)

### Bug Fixes

- **ui:** fix issues with `size` middleware ([278a1d7](https://github.com/sanity-io/ui/commit/278a1d7b96792388ea97c43ab6bc240b45fd85e9))
