import {Text} from '@sanity/ui'

// ✗ <TextArea readOnly value={longText} />. A read-only TextArea ignores the mouse, so users can't scroll or select it
// ✓ show long text with Text
export function Example({longText}: {longText: string}) {
  return <Text>{longText}</Text>
}
