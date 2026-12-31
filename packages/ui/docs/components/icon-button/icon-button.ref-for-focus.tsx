import {AddIcon} from '@sanity/icons/Add'
import {IconButton, Tooltip} from '@sanity/ui'
import {useEffect, useRef} from 'react'

// ✓ pass ref straight to IconButton. The ref reaches the rendered button element.
export function Example({onAdd}: {onAdd: () => void}) {
  const ref = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    ref.current?.focus()
  }, [])

  return (
    <Tooltip content="Add item">
      <IconButton ref={ref} icon={AddIcon} aria-label="Add item" level="tertiary" onClick={onAdd} />
    </Tooltip>
  )
}
