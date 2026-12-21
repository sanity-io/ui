import {Box, Code} from '@sanity/ui'

// @audit-ignore-start
// ✗ <Code style={{ maxWidth: '24rem' }}>…</Code>
// @audit-ignore-end
// ✓ wrap Code in a Box, and set maxWidth on the Box
export function Example() {
  return (
    <Box maxWidth="24rem">
      <Code>{`npx @sanity/ui-codemod@1.0.0-alpha.18 latest:code --paths ./src`}</Code>
    </Box>
  )
}
