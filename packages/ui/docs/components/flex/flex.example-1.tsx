import { Flex } from '@sanity/ui'

// Column on mobile → row at 600px
export function Example() {
  return (
    <Flex
      flexDirection={['column', undefined, 'row']}
      gap={[2, undefined, 3]}
      alignItems={['flex-start', undefined, 'center']}
    />
  )
}
