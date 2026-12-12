import { StrictMode, useEffect } from 'react'
import { createRoot } from 'react-dom/client'
import App from './AppV2'
import './styles.css'

function AccessibilityBridge() {
  useEffect(() => {
    document.querySelectorAll('.wordmark').forEach(link => link.setAttribute('aria-label', 'SS. — Subarna Sutradhar home'))
  }, [])
  return null
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
    <AccessibilityBridge />
  </StrictMode>,
)
