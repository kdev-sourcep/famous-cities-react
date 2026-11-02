import React, { useState, useEffect } from 'react'
import nav from '../data/nav.json'

function ThemeToggle() {
  const [light, setLight] = useState(false)
  useEffect(() => {
    setLight(document.documentElement.getAttribute('data-theme') === 'light')
  }, [])
  const toggle = () => {
    const next = !light
    setLight(next)
    if (next) document.documentElement.setAttribute('data-theme', 'light')
    else document.documentElement.removeAttribute('data-theme')
    try { localStorage.setItem('fc_theme', next ? 'light' : 'dark') } catch (e) {}
  }
  return (
    <button type="button" className="nav-all nav-theme" aria-label="Toggle light or dark mode" onClick={toggle}>
      {light ? '🌙 DARK' : '☀ LIGHT'}
    </button>
  )
}

function RegionMenu({ region, cities }) {
  const [open, setOpen] = useState(false)
  useEffect(() => {
    if (!open) return
    const close = (e) => { if (!e.target.closest('.nav-region')) setOpen(false) }
    const esc = (e) => { if (e.key === 'Escape') setOpen(false) }
    document.addEventListener('click', close)
    document.addEventListener('keydown', esc)
    return () => {
      document.removeEventListener('click', close)
      document.removeEventListener('keydown', esc)
    }
  }, [open])
  return (
    <div className={`nav-region${open ? ' open' : ''}`}>
      <button
        type="button"
        className="nav-region-btn"
        aria-haspopup="true"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        {region} <span className="nav-caret">▾</span>
      </button>
      <div className="nav-menu">
        {cities.map((c) => (
          <a key={c.slug} href={`/${c.slug}.html`}>{c.name}</a>
        ))}
      </div>
    </div>
  )
}

export default function Header() {
  return (
    <header className="u-header">
      <div className="site-title">
        <h1>FAMOUS CITIES</h1>
        <div className="title-rule" />
      </div>
      <nav className="city-nav" aria-label="Cities by region">
        {nav.map((r) => <RegionMenu key={r.region} {...r} />)}
        <a className="nav-all" href="/cities.html">ALL CITIES</a>
        <a className="nav-all nav-gofundme" href="/support.html">GOFUNDME</a>
        <a className="nav-all nav-speed" href="/speed-tour.html">⚡SPEED&#8217;S TOUR</a>
        <ThemeToggle />
      </nav>
    </header>
  )
}
