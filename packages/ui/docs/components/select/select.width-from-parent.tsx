import {Box, Select} from '@sanity/ui'

// @audit-ignore-start
// ✗ <Select style={{width: 240}} />. Select fills its container
// @audit-ignore-end
// ✓ size it from a wrapping Box or a grid cell
export function Example() {
  return (
    <Box maxWidth="15rem">
      <Select aria-label="Sort by">
        <option value="updated">Last updated</option>
        <option value="created">Date created</option>
        <option value="title">Title</option>
      </Select>
    </Box>
  )
}
