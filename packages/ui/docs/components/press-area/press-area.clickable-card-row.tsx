import {CheckmarkCircleIcon} from '@sanity/icons/CheckmarkCircle'
import {EditIcon} from '@sanity/icons/Edit'
import {Badge, Card, Flex, Heading, PressArea, Text, VStack} from '@sanity/ui'

type Recipe = {
  title: string
  cuisine: string
  prepTime: string
  status: 'Published' | 'Draft'
}

// Each status pairs a tone with an icon, so the state isn't carried by color alone.
const STATUS_BADGE = {
  Published: {icon: CheckmarkCircleIcon, tone: 'positive'},
  Draft: {icon: EditIcon, tone: 'caution'},
} as const

// The whole Card is the press target. The aria-label names the action, not the layout.
export function Example({recipe, onSelect}: {recipe: Recipe; onSelect: () => void}) {
  return (
    <PressArea onClick={onSelect} aria-label={`Open recipe: ${recipe.title}`}>
      <Card>
        <Flex alignItems="center" justifyContent="space-between" gap={3}>
          <VStack gap={1}>
            <Heading as="h3" size={1}>
              {recipe.title}
            </Heading>
            <Text size={1} muted>
              {recipe.cuisine} · {recipe.prepTime}
            </Text>
          </VStack>
          <Badge
            iconStart={STATUS_BADGE[recipe.status].icon}
            tone={STATUS_BADGE[recipe.status].tone}
            text={recipe.status}
          />
        </Flex>
      </Card>
    </PressArea>
  )
}
