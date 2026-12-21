import {Menu} from '@sanity/ui'

// ✗ subtext on every item repeats information the label already gives
// ✓ subtext only on the one item that needs extra context to be understood
export function Example({onRestore}: {onRestore: () => void}) {
  return (
    <>
      <Menu.Button text="Rename" />
      <Menu.Button
        text="Restore version"
        subtext="Replaces the current draft"
        onClick={onRestore}
      />
    </>
  )
}
