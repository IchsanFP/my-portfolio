import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.tsx'
// fonts are bundled with the site (no request to Google Fonts): Archivo with its width axis for the
// wide headings, JetBrains Mono for labels, Caveat for the sketchbook's handwriting
import '@fontsource-variable/archivo/wdth.css'
import '@fontsource/jetbrains-mono/400.css'
import '@fontsource/jetbrains-mono/500.css'
import '@fontsource/caveat/500.css'
import '@fontsource/caveat/600.css'
import './index.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
