import {Checkbox, Flex, Text, VStack} from '@sanity/ui'

// Row selection in a list of rows. Each Checkbox is named by its row's name text with
// aria-labelledby, so screen readers announce "Select Ada Lovelace" without printing
// the name beside every checkbox. The header checkbox has no visible text to point at,
// so it uses aria-label.
//
// The header checkbox is the "select all" parent: `indeterminate` renders the
// mixed mark when some but not all rows are selected. Set `checked` false
// while indeterminate is true, because the mixed mark replaces the tick.

export function SelectableRows({
  rows,
  selected,
  onToggleRow,
  onToggleAll,
}: {
  rows: {id: string; name: string}[]
  selected: string[]
  onToggleRow: (id: string) => void
  onToggleAll: (checked: boolean) => void
}) {
  const allSelected = rows.length > 0 && selected.length === rows.length
  const someSelected = selected.length > 0 && !allSelected

  return (
    <VStack gap={2}>
      <Flex alignItems="center" gap={3}>
        <Checkbox
          aria-label="Select all rows"
          checked={allSelected}
          indeterminate={someSelected}
          onChange={(event) => onToggleAll(event.currentTarget.checked)}
        />
        <Text size={1} muted>
          Name
        </Text>
      </Flex>
      {rows.map((row) => (
        <Flex key={row.id} alignItems="center" gap={3}>
          <Checkbox
            aria-labelledby={`row-${row.id}-name`}
            checked={selected.includes(row.id)}
            onChange={() => onToggleRow(row.id)}
          />
          <Text id={`row-${row.id}-name`}>{row.name}</Text>
        </Flex>
      ))}
    </VStack>
  )
}
