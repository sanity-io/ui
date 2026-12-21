import {Avatar} from '@sanity/ui'

// @audit-ignore-start
export function Wrong() {
  // ✗ Avatar has no initials prop. TS error. A single letter as name doesn't name the person either.
  // @ts-expect-error Avatar has no initials prop
  const avatar = <Avatar initials="AL" />
  return avatar
}
// @audit-ignore-end

// ✓ pass the full name. Avatar shows its first letter when there's no image.
export function Example() {
  return <Avatar name="Ada Lovelace" />
}
