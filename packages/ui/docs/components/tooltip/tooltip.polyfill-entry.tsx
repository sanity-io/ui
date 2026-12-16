// The entry file. Import the polyfills on the line above the stylesheet. Tooltip and Dialog
// fail without them.
import {createRoot} from 'react-dom/client'
import '@sanity/ui/polyfills'

import '@sanity/ui/styles.css'
import App from './App'

createRoot(document.getElementById('root')!).render(<App />)
