import { Flex } from '@sanity/ui'

// Column on mobile → row at 600px
export function Example() {
  return (
    <Flex
      flexDirection={['column', null, 'row']}
      gap={[2, null, 3]}
      alignItems={['flex-start', null, 'center']}
    />
  )
}
