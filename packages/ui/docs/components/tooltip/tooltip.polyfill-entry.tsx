import {Button, Tooltip} from '@sanity/ui'
import '@sanity/ui/polyfills'

import '@sanity/ui/styles.css'
// The entry file. Import the polyfills on the line above the stylesheet. Tooltip and Dialog
// fail without them.
import {createRoot} from 'react-dom/client'

function App() {
  return (
    <Tooltip content="Publishes the page to your live site">
      <Button text="Publish" />
    </Tooltip>
  )
}

createRoot(document.getElementById('root')!).render(<App />)
