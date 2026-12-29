import {Button} from '@sanity/ui'
import {useEffect, useRef} from 'react'

// ✓ pass ref straight to Button. The ref reaches the rendered button element.
export function Example() {
  const ref = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    ref.current?.focus()
  }, [])

  return <Button level="primary" ref={ref} text="Continue to checkout" />
}
