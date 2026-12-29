import {Button, Flex} from '@sanity/ui'

// @audit-ignore-start
// ✗ three level="primary" buttons in one section, which compete for attention
// @audit-ignore-end
// ✓ tertiary for most actions, and one primary for the section's single most important action
export function Example({
  onPreview,
  onCancel,
  onPublish,
}: {
  onPreview: () => void
  onCancel: () => void
  onPublish: () => void
}) {
  return (
    <Flex gap={2} justifyContent="flex-end">
      <Button level="tertiary" text="Preview" onClick={onPreview} />
      <Button level="tertiary" text="Cancel" onClick={onCancel} />
      <Button level="primary" text="Publish" onClick={onPublish} />
    </Flex>
  )
}
