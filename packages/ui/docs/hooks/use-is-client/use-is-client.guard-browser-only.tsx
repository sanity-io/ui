import {useIsClient, Box} from '@sanity/ui'

// The server and the first client render both see false, so they match.
// Once the page hydrates, the browser-only panel appears.
export function Example() {
  const isClient = useIsClient()

  return <Box>{isClient && <BrowserOnlyPanel />}</Box>
}

function BrowserOnlyPanel() {
  return <Box>{window.innerWidth} px wide</Box>
}
