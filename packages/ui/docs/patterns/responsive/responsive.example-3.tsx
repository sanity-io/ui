import { Text } from '@sanity/ui'

// A title: 1 line on mobile, 2 on tablet, unclamped on desktop
export function Example() {
  return (
    <Text size={1} weight="semibold" truncate={[1, 1, 2]}>
      {document.title}
    </Text>
  )
}
