import {Box, Card, Text, VStack} from '@sanity/ui'

// Set tone on the Card. Its children use the semantic tokens, so the surface,
// the text and the separators change together with the tone.
export function Example() {
  return (
    <Card tone="critical">
      <VStack>
        <Box borderBottom paddingY={2}>
          <Text>Invoice 1042</Text>
        </Box>
        <Box paddingY={2}>
          <Text>Invoice 1043</Text>
        </Box>
      </VStack>
    </Card>
  )
}
