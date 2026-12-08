import {Box} from '@sanity/ui'

export function Example() {
  return <Box padding={[2, null, 4]}>{/* 8px on mobile, 20px on 600px+ */}</Box>
}
