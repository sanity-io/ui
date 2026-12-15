import {Box, Code} from '@sanity/ui'

// ✗ <Code style={{ maxWidth: '24rem' }}>…</Code>
// ✓ wrap Code in a Box, and set maxWidth on the Box
export function Example() {
  return (
    <Box maxWidth="24rem">
      <Code>{`npx @sanity/ui-codemod@1.0.0-alpha.18 latest:code --paths ./src`}</Code>
    </Box>
  )
}
