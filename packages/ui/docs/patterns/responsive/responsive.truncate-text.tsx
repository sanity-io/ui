import {Heading, Text, VStack} from '@sanity/ui'

// ✗ Inline overflow styles bypass the spacing scale and break in flex containers
export function Wrong1() {
  return (
    <Heading as="h2" style={{overflow: 'hidden', whiteSpace: 'nowrap', textOverflow: 'ellipsis'}}>
      Long title
    </Heading>
  )
}

// ✓ Single-line truncation
export function Correct1() {
  return (
    <Heading as="h2" truncate={1}>
      Long title
    </Heading>
  )
}

// ✓ Multi-line clamp on a long title in a list row
export function Correct2() {
  return (
    <Text size={1} weight="semibold" truncate={2}>
      {document.title}
    </Text>
  )
}

// ✗ Clamped body text. The preview cuts the sentence mid-thought.
export function Wrong2() {
  return (
    <Text size={1} truncate={2} as="p">
      {document.bodyPreview}
    </Text>
  )
}

// ✓ The row shows the title and metadata. The body stays in the detail view.
export function Correct3() {
  return (
    <VStack gap={2}>
      <Text size={1} weight="semibold" truncate={1}>
        {document.title}
      </Text>
      <Text size={1} muted truncate={1}>
        {document.author} · {document.updatedAt}
      </Text>
    </VStack>
  )
}
