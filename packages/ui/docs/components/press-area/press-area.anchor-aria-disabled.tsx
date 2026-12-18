import {PressArea, Text} from '@sanity/ui'
import type {MouseEvent} from 'react'

const preventNavigation = (event: MouseEvent) => event.preventDefault()

// ✗ <PressArea as="a" href="/export" disabled>, because <a> has no native disabled
// ✓ aria-disabled marks the state, and onClick stops navigation
export function Example() {
  return (
    <PressArea as="a" href="/export" aria-disabled="true" onClick={preventNavigation}>
      <Text muted>Export (unavailable)</Text>
    </PressArea>
  )
}
