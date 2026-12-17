import {Badge, Card, Flex, Heading, PressArea, Text, VStack} from '@sanity/ui'

type Recipe = {
  title: string
  cuisine: string
  prepTime: string
  status: 'Published' | 'Draft'
}

// The whole Card is the press target. The aria-label names the action, not the layout.
export function RecipeRow({recipe, onSelect}: {recipe: Recipe; onSelect: () => void}) {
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
          <Badge tone={recipe.status === 'Published' ? 'positive' : 'caution'}>
            {recipe.status}
          </Badge>
        </Flex>
      </Card>
    </PressArea>
  )
}
