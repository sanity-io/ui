import {Tabs, Text} from '@sanity/ui'
import {useState} from 'react'

export function Example() {
  const [value, setValue] = useState('drafts')

  return (
    <Tabs value={value} onValueChange={setValue}>
      <Tabs.List aria-label="Documents">
        <Tabs.Tab value="drafts" label="Drafts" />
        <Tabs.Tab value="published" label="Published" />
      </Tabs.List>
      <Tabs.Panel value="drafts" padding={3}>
        <Text>Documents you have not published yet.</Text>
      </Tabs.Panel>
      <Tabs.Panel value="published" padding={3}>
        <Text>Documents that are live.</Text>
      </Tabs.Panel>
    </Tabs>
  )
}
