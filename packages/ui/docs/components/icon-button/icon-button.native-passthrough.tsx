import {CloseIcon} from '@sanity/icons/Close'
import {IconButton} from '@sanity/ui'
import {useRef} from 'react'

// @audit-ignore-start
// ✗ a hand-written <button> to get a ref or a tabIndex. It loses the IconButton styles and states.
// @audit-ignore-end
// ✓ IconButton passes ref, id, title, tabIndex, data-*, aria-* and event handlers through
export function Example({onDismiss}: {onDismiss: () => void}) {
  const ref = useRef<HTMLButtonElement>(null)

  return (
    <IconButton
      ref={ref}
      id="dismiss-banner"
      icon={CloseIcon}
      aria-label="Dismiss banner"
      title="Dismiss banner"
      data-testid="dismiss-banner"
      onClick={onDismiss}
    />
  )
}
