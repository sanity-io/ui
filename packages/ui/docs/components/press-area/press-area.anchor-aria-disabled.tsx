import {PressArea, Text} from '@sanity/ui'
import type {MouseEvent} from 'react'

const preventNavigation = (event: MouseEvent) => event.preventDefault()

// @audit-ignore-start
// ✗ <PressArea as="a" href="/export" disabled>, because <a> has no native disabled
// @audit-ignore-end
// ✓ aria-disabled marks the state, and onClick stops navigation
export function Example() {
  return (
    <PressArea as="a" href="/export" aria-disabled="true" onClick={preventNavigation}>
      <Text muted>Export (unavailable)</Text>
    </PressArea>
  )
}
