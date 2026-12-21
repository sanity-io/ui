import {Button, Text, VStack} from '@sanity/ui'
import {useState} from 'react'

// @audit-ignore-start
// ✗ <Button disabled={!title} text="Publish" />, where people can't tell what is missing
// @audit-ignore-end
// ✓ keep the button enabled, and say what is missing once it is pressed
export function Example({title, onPublish}: {title: string; onPublish: () => void}) {
  const [showError, setShowError] = useState(false)

  return (
    <VStack gap={2}>
      <Button text="Publish" onClick={() => (title ? onPublish() : setShowError(true))} />
      {showError && !title && <Text tone="critical">Error: add a title to publish.</Text>}
    </VStack>
  )
}
