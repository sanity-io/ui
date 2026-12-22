import {Heading, Text, VStack} from '@sanity/ui'

type Doc = {title: string; bodyPreview: string; author: string; updatedAt: string}

// @audit-ignore-start
// ✗ Inline overflow styles bypass the spacing scale and break in flex containers
export function Wrong1() {
  return (
    <Heading as="h2" style={{overflow: 'hidden', whiteSpace: 'nowrap', textOverflow: 'ellipsis'}}>
      Long title
    </Heading>
  )
}
// @audit-ignore-end

// ✓ Single-line truncation
export function Correct1() {
  return (
    <Heading as="h2" truncate={1}>
      Long title
    </Heading>
  )
}

// ✓ Multi-line clamp on a long title in a list row
export function Correct2({doc}: {doc: Doc}) {
  return (
    <Text size={1} weight="semibold" truncate={2}>
      {doc.title}
    </Text>
  )
}

// @audit-ignore-start
// ✗ Clamped body text. The preview cuts the sentence mid-thought.
export function Wrong2({doc}: {doc: Doc}) {
  return (
    <Text size={1} truncate={2} as="p">
      {doc.bodyPreview}
    </Text>
  )
}
// @audit-ignore-end

// ✓ The row shows the title and metadata. The body stays in the detail view.
export function Correct3({doc}: {doc: Doc}) {
  return (
    <VStack gap={2}>
      <Text size={1} weight="semibold" truncate={1}>
        {doc.title}
      </Text>
      <Text size={1} muted truncate={1}>
        {doc.author} · {doc.updatedAt}
      </Text>
    </VStack>
  )
}
