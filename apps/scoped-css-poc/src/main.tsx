import '@sanity/ui/polyfills'
import './host.css'
import './sanity-ui.built.css'
import {PortalProvider} from '@sanity/ui'
import {StrictMode} from 'react'
import {createRoot} from 'react-dom/client'

import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <div className="host-chrome">
      <h1>Host application</h1>
      <p>Everything outside the embed uses the hostile host CSS above.</p>
      <button type="button">Host button</button>
    </div>

    <div id="sanity-embed">
      <PortalProvider>
        <App />
      </PortalProvider>
    </div>
  </StrictMode>,
)
