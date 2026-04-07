import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import PokedexNotes from '../pokedex-notes.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <PokedexNotes />
  </StrictMode>,
)
