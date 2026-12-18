import {PressArea, Text, VStack} from '@sanity/ui'

// The link to the current page gets aria-current="page"
export function Example() {
  return (
    <nav>
      <VStack gap={1}>
        <PressArea as="a" href="/recipes" aria-current="page">
          <Text>Recipes</Text>
        </PressArea>
        <PressArea as="a" href="/menus">
          <Text>Menus</Text>
        </PressArea>
      </VStack>
    </nav>
  )
}
