{/* ✗ — Button inside a clickable PressArea — screen readers can't reach the inner Button reliably */}
<PressArea onClick={openRow}>
  <Card>
    <Heading as="h3">{title}</Heading>
    <Button text="Quick edit" onClick={openEditor} />
  </Card>
</PressArea>

{/* ✓ — move the secondary action outside the press surface */}
<Flex alignItems="center" gap={2}>
  <PressArea onClick={openRow} aria-label={`Open ${title}`}>
    <Card>
      <Heading as="h3">{title}</Heading>
    </Card>
  </PressArea>
  <Button text="Quick edit" onClick={openEditor} />
</Flex>
