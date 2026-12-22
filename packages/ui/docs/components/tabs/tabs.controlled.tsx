import {Tabs, Text} from '@sanity/ui'
import {useState} from 'react'

// ✓ Tabs is controlled. The parent holds the selected value and passes it in.
export function Example() {
  const [value, setValue] = useState('content')

  return (
    <Tabs value={value} onValueChange={setValue}>
      <Tabs.List aria-label="Document views">
        <Tabs.Tab label="Content" value="content" />
        <Tabs.Tab label="Preview" value="preview" />
        <Tabs.Tab label="History" value="history" />
      </Tabs.List>
      <Tabs.Panel value="content" padding={3}>
        <Text>Edit the document body.</Text>
      </Tabs.Panel>
      <Tabs.Panel value="preview" padding={3}>
        <Text>See the page as readers will.</Text>
      </Tabs.Panel>
      <Tabs.Panel value="history" padding={3}>
        <Text>Review past versions.</Text>
      </Tabs.Panel>
    </Tabs>
  )
}
