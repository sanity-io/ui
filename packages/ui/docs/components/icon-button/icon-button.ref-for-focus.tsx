import {AddIcon} from '@sanity/icons/Add'
import {IconButton} from '@sanity/ui'
import {useEffect, useRef} from 'react'

// ✓ pass ref straight to IconButton. The ref reaches the rendered button element.
export function Example({onAdd}: {onAdd: () => void}) {
  const ref = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    ref.current?.focus()
  }, [])

  return <IconButton ref={ref} icon={AddIcon} aria-label="Add item" onClick={onAdd} />
}
