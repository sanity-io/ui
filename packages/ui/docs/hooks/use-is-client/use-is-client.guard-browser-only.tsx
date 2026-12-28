import {useIsClient} from '@sanity/ui'

// The server and the first client render both see false, so they match.
// Once the page hydrates, the browser-only panel appears.
export function Example() {
  const isClient = useIsClient()

  return <div>{isClient && <BrowserOnlyPanel />}</div>
}

function BrowserOnlyPanel() {
  return <div>{window.innerWidth} px wide</div>
}
