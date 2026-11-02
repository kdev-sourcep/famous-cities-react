import React, { useState, useEffect } from 'react'
import { GROUPS, tpWrap, PACK_ITEMS } from '../data/booking.js'

function today() {
  const d = new Date()
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

export default function BookingWidget({ city }) {
  const min = today()
  const [inD, setInD] = useState('')
  const [outD, setOutD] = useState('')
  const [adults, setAdults] = useState('2')
  const [restored, setRestored] = useState(false)

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('fc_trip') || 'null')
      if (saved?.inD && saved.inD >= min) {
        setInD(saved.inD)
        if (saved.outD && saved.outD > saved.inD) setOutD(saved.outD)
        if (saved.adults) setAdults(saved.adults)
        setRestored(true)
      }
    } catch (e) {}
  }, [])

  useEffect(() => {
    try {
      localStorage.setItem('fc_trip', JSON.stringify({ inD, outD, adults }))
    } catch (e) {}
  }, [inD, outD, adults])

  const has = !!(inD && outD && outD > inD)
  const hint = has
    ? `Links now search ${inD} to ${outD} for ${adults} ${adults === '1' ? 'guest' : 'guests'}.${restored ? ' (restored from your last visit)' : ''}`
    : (inD && outD ? 'Check-out must be after check-in.' : 'Pick dates to compare prices across every site in one click.')

  const t = { c: encodeURIComponent(city), city, inD, outD, adults, has }
  const amazonTag = typeof window !== 'undefined' ? window.FC_AFF?.amazon_tag : null

  return (
    <div className="trip-links">
      <div className="trip-dates">
        <span className="trip-dates-label">When are you going?</span>
        <label>Check-in <input type="date" min={min} value={inD} onChange={(e) => setInD(e.target.value)} /></label>
        <label>Check-out <input type="date" min={inD || min} value={outD} onChange={(e) => setOutD(e.target.value)} /></label>
        <label>
          Guests
          <select value={adults} onChange={(e) => setAdults(e.target.value)}>
            {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
              <option key={n} value={String(n)}>{n} {n === 1 ? 'guest' : 'guests'}</option>
            ))}
          </select>
        </label>
        <span className="trip-dates-hint">{hint}</span>
      </div>
      <div className="trip-grid">
        {GROUPS.map((g) => (
          <div className="trip-group" key={g.title}>
            <h4 className="trip-group-title">{g.title}</h4>
            <div className="trip-buttons">
              {g.sites.map((s) => (
                <a key={s.name} className="trip-btn" href={tpWrap(s.name, s.url(t))} target="_blank" rel="sponsored noopener noreferrer">
                  {s.icon} {s.name}
                </a>
              ))}
            </div>
          </div>
        ))}
      </div>
      {amazonTag && (
        <div className="pack-card">
          <h4 className="trip-group-title">🎒 Pack for {city}</h4>
          <div className="trip-buttons">
            {PACK_ITEMS.map((item) => (
              <a key={item.k} className="trip-btn pack-btn" href={`https://www.amazon.com/s?k=${item.k}&tag=${encodeURIComponent(amazonTag)}`} target="_blank" rel="sponsored noopener noreferrer">
                {item.name}
              </a>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
