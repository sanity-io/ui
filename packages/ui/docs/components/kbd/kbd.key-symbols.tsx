import {KBD} from '@sanity/ui'

// ✗ "Cmd" is a word, not the Mac key symbol
export function Wrong() {
  return <KBD text="Cmd" />
}

// ✓ ⌘ is the standard symbol for the Command key
export function Example() {
  return <KBD text="⌘" />
}
