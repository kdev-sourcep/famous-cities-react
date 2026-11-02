import React from 'react'
import pages from '../data/pages.json'

export default function Cities() {
  return (
    <main>
      <section className="all-cities">
        <div className="sheet">
          <h1 className="fun-facts-title">ALL CITIES</h1>
          {pages.cities_dir.map((r) => (
            <div key={r.region}>
              <h2 className="region-head">{r.region}</h2>
              <div className="city-grid">
                {r.cities.map((c) => (
                  <a key={c.slug} className="city-cell" href={`/${c.slug}.html`}>
                    {c.img && <img src={`/${c.img}`} alt={c.name} loading="lazy" />}
                    <span>{c.name}</span>
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  )
}
