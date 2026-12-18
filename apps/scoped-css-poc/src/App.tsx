import {AddIcon} from '@sanity/icons/Add'
import {Button, Card, Flex, Heading, Text} from '@sanity/ui'

export default function App() {
  return (
    <Flex flexDirection="column" gap={3} padding={4}>
      <Heading as="h2" size={2}>
        Sanity UI inside #sanity-embed
      </Heading>
      <Text muted>
        Styles come from <code>sanity-ui css build</code>, not global{' '}
        <code>@sanity/ui/styles.css</code>.
      </Text>
      <Card density="loose">
        <Text size={1}>Card surface and typography should match Sanity UI, not Comic Sans.</Text>
      </Card>
      <Button iconStart={AddIcon} text="Scoped button" />
    </Flex>
  )
}
