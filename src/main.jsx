import './index.css'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'

// Images can't be dragged out, long-pressed or right-clicked to save, at any size (CSS in index.css covers selection and the iOS callout)
const guard = e => { if (e.target instanceof Element && e.target.closest('img, picture, canvas, video')) e.preventDefault() }
document.addEventListener('contextmenu', guard)
document.addEventListener('dragstart', guard)

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
