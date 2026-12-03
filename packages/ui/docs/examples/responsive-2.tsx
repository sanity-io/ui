{/* ✗ Inline overflow styles bypass the spacing scale and break in flex containers */}
<Heading
  as="h2"
  style={{ overflow: 'hidden', whiteSpace: 'nowrap', textOverflow: 'ellipsis' }}
>
  Long title
</Heading>

{/* ✓ Single-line truncation */}
<Heading as="h2" truncate={1}>Long title</Heading>

{/* ✓ Multi-line clamp on a long title in a list row */}
<Text size={1} weight="semibold" truncate={2}>
  {document.title}
</Text>

{/* ✗ Clamped body text. The preview cuts the sentence mid-thought. */}
<Text size={1} truncate={2} as="p">
  {document.bodyPreview}
</Text>

{/* ✓ The row shows the title and metadata. The body stays in the detail view. */}
<VStack gap={2}>
  <Text size={1} weight="semibold" truncate={1}>{document.title}</Text>
  <Text size={1} muted truncate={1}>{document.author} · {document.updatedAt}</Text>
</VStack>
