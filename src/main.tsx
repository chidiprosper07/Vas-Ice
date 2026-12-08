import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import App from './App'

const container = document.getElementById('root')
if (!container) throw new Error('Root container #root was not found')

const tree = (
  <StrictMode>
    <App />
  </StrictMode>
)

// Hydrate the prerendered markup when present, otherwise mount fresh.
if (container.hasChildNodes()) {
  hydrateRoot(container, tree)
} else {
  createRoot(container).render(tree)
}
