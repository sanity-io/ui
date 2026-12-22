import {Text} from '@sanity/ui'

// @audit-ignore-start
// ✗ <TextArea readOnly value={longText} />. A read-only TextArea ignores the mouse, so users can't scroll or select it
// @audit-ignore-end
// ✓ show long text with Text
export function Example({longText}: {longText: string}) {
  return <Text>{longText}</Text>
}
