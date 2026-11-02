import React, { useEffect, useState } from 'react'
import cities from '../data/cities.json'

const MAX = 8

export default function RecentStrip({ currentSlug }) {
  const [items, setItems] = useState([])

  useEffect(() => {
    try {
      const file = `${currentSlug}.html`
      const city = cities.find((c) => c.slug === currentSlug)
      let rec = []
      try { rec = JSON.parse(localStorage.getItem('fc_recent') || '[]') } catch (e) {}
      rec = rec.filter((r) => r.u !== file)
      rec.unshift({ n: city?.name || currentSlug, u: file })
      rec = rec.slice(0, MAX)
      localStorage.setItem('fc_recent', JSON.stringify(rec))
      setItems(rec.filter((r) => r.u !== file))
    } catch (e) {}
  }, [currentSlug])

  if (!items.length) return null
  return (
    <div className="recent-strip">
      <span className="recent-label">Recently viewed</span>
      {items.map((r) => <a key={r.u} href={`/${r.u}`}>{r.n}</a>)}
    </div>
  )
}
