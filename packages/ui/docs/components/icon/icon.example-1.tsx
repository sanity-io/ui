import { Icon } from '@sanity/ui'
import { CloseIcon } from '@sanity/icons/Close'
import { SearchIcon } from '@sanity/icons/Search'

// decorative icon — next to visible text label; hidden automatically
export function Example1() {
  return (
    <Icon icon={SearchIcon} />
  )
}

// meaningful icon — only icon, no adjacent text
export function Example2() {
  return (
    <Icon icon={CloseIcon} aria-label="Close dialog" />
  )
}

// from 5.0.0-alpha.12 an element works too; its aria-label counts
export function Example3() {
  return (
    <Icon icon={<CloseIcon aria-label="Close dialog" />} />
  )
}
