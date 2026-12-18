import {Text} from '@sanity/ui'

// Single-line text clips with an ellipsis when it overflows its container
export function Example({title}: {title: string}) {
  return <Text truncate={1}>{title}</Text>
}
