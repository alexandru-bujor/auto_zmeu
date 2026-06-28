import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './theme/variables.css'
import './index.css'
import App from './App.tsx'

const savedTheme = localStorage.getItem('crm_theme')
if (savedTheme) {
  document.documentElement.setAttribute('data-theme', savedTheme)
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
