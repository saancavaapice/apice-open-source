import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter } from 'react-router'
import { App } from '@/app/app'
import { ThemeProvider } from '@/app/theme-provider'
import './styles.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider>
      <HashRouter><App /></HashRouter>
    </ThemeProvider>
  </StrictMode>,
)
