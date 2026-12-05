import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { EXPERIENCE_PATH, PROJECTS_PATH } from './constants/pages.js'

const legacyPath = {
  '#work': PROJECTS_PATH,
  '#experience': EXPERIENCE_PATH,
}[window.location.hash]

if (window.location.pathname === '/' && legacyPath) {
  window.location.replace(legacyPath + window.location.search)
} else {
  createRoot(document.getElementById('root')).render(
    <StrictMode>
      <App />
    </StrictMode>,
  )
}
