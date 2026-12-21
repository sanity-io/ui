import {Tabs, Text} from '@sanity/ui'
import {useState} from 'react'

// @audit-ignore-start
// ✗ "Draft notes" and "Draft-notes" both become "draft-notes" in the ids Tabs builds
export function Wrong() {
  const [value, setValue] = useState('Draft notes')
  return (
    <Tabs value={value} onValueChange={setValue}>
      <Tabs.List aria-label="Notes">
        <Tabs.Tab label="Draft notes" value="Draft notes" />
        <Tabs.Tab label="Draft-notes" value="Draft-notes" />
      </Tabs.List>
    </Tabs>
  )
}
// @audit-ignore-end

// ✓ values that differ by more than spaces and punctuation
export function Example() {
  const [value, setValue] = useState('draft')
  return (
    <Tabs value={value} onValueChange={setValue}>
      <Tabs.List aria-label="Notes">
        <Tabs.Tab label="Draft notes" value="draft" />
        <Tabs.Tab label="Reviewed notes" value="reviewed" />
      </Tabs.List>
      <Tabs.Panel value="draft" padding={3}>
        <Text>Notes you are still writing.</Text>
      </Tabs.Panel>
      <Tabs.Panel value="reviewed" padding={3}>
        <Text>Notes a teammate has checked.</Text>
      </Tabs.Panel>
    </Tabs>
  )
}
