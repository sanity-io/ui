import {Tabs, Text} from '@sanity/ui'

// ✗ conditional rendering unmounts the panel, and its state is lost
export function Wrong({selected}: {selected: string}) {
  return (
    <Tabs value={selected} onValueChange={() => undefined}>
      {selected === 'content' && (
        <Tabs.Panel value="content">
          <Text>Draft text</Text>
        </Tabs.Panel>
      )}
    </Tabs>
  )
}

// ✓ render every panel. Tabs.Panel hides the ones that aren't selected, and their content keeps its state.
export function Example({selected}: {selected: string}) {
  return (
    <Tabs value={selected} onValueChange={() => undefined}>
      <Tabs.Panel value="content" padding={3}>
        <Text>Draft text</Text>
      </Tabs.Panel>
      <Tabs.Panel value="preview" padding={3}>
        <Text>Preview text</Text>
      </Tabs.Panel>
    </Tabs>
  )
}
