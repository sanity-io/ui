import {ErrorOutlineIcon} from '@sanity/icons/ErrorOutline'
import {Tabs, Text} from '@sanity/ui'
import {useState} from 'react'

// ✓ tone and icon together show that the tab has failed
export function Example() {
  const [value, setValue] = useState('failed')

  return (
    <Tabs value={value} onValueChange={setValue}>
      <Tabs.List aria-label="Imports">
        <Tabs.Tab label="Failed" value="failed" tone="critical" icon={ErrorOutlineIcon} />
        <Tabs.Tab label="Completed" value="completed" />
      </Tabs.List>
      <Tabs.Panel value="failed" padding={3}>
        <Text>Two files could not be imported.</Text>
      </Tabs.Panel>
      <Tabs.Panel value="completed" padding={3}>
        <Text>Eight files were imported.</Text>
      </Tabs.Panel>
    </Tabs>
  )
}
