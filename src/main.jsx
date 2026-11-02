import React from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import App from './App.jsx'
import './styles.css'

const page = window.__PAGE__ || { type: 'city', slug: 'LONDON' }
const el = document.getElementById('root')

if (el.hasChildNodes()) {
  hydrateRoot(el, <App page={page} />)
} else {
  createRoot(el).render(<App page={page} />)
}
