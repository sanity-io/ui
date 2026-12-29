import {ErrorOutlineIcon} from '@sanity/icons/ErrorOutline'
import {Button, Flex, Icon, Text, VStack} from '@sanity/ui'
import {useState} from 'react'

// @audit-ignore-start
// ✗ <Button disabled={!title} text="Publish" />, where people can't tell what is missing
// @audit-ignore-end
// ✓ keep the button enabled, and say what is missing once it is pressed
export function Example({title, onPublish}: {title: string; onPublish: () => void}) {
  const [showError, setShowError] = useState(false)

  return (
    <VStack gap={2}>
      <Button
        level="primary"
        text="Publish"
        onClick={() => (title ? onPublish() : setShowError(true))}
      />
      {showError && !title && (
        <Flex alignItems="center" gap={2}>
          <Icon icon={ErrorOutlineIcon} tone="critical" />
          <Text tone="critical">Error: add a title to publish.</Text>
        </Flex>
      )}
    </VStack>
  )
}
