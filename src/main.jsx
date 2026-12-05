import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { legacyWorkLinks } from './constants/pages.js'

const pathname = window.location.pathname.replace(/\/(?:index\.html)?$/, '') + '/'
const legacyLink = legacyWorkLinks[pathname]

if (legacyLink) {
  window.location.replace('/' + window.location.search + legacyLink)
} else {
  createRoot(document.getElementById('root')).render(
    <StrictMode>
      <App />
    </StrictMode>,
  )
}
