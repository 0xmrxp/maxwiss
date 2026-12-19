/**
 * Browser entry point for MAXWISS.
 *
 * This file mounts the React application and loads the global design system.
 */
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import './styles/index.css'

/**
 * Find the root element declared in index.html.
 *
 * A missing root is a build error and should fail loudly during development.
 */
const rootElement = document.getElementById('root')

// Stop startup with a clear error if the document shell is incomplete.
if (!rootElement) {
  throw new Error('MAXWISS root element was not found.')
}

// StrictMode helps surface unsafe effects during development.
createRoot(rootElement).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
