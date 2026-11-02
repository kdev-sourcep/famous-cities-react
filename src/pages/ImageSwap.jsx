import React, { useState } from 'react'
import data from '../data/image_swap.json'

const ORDER = [
  { id: 'people', icon: '/images/person2.png' },
  { id: 'location', icon: '/images/location1.png' },
  { id: 'promotion', icon: '/images/promotion1.png' },
  { id: 'prosperity', icon: '/images/prosperity-icon.png' },
  { id: 'programming', icon: '/images/programming1.png' },
  { id: 'product', icon: '/images/product1.png' },
]

export default function ImageSwap() {
  const [active, setActive] = useState('people')
  const cur = data[active] || {}
  return (
    <main>
      <section className="legend-section">
        <div className="sheet">
          <h1 className="fun-facts-title">METHODOLOGY</h1>
          <div className="legend-img">
            <img src="/images/Legend.png" alt="Legend of ranking icons" useMap="#legendmap" />
          </div>
          <div className="swap-icons">
            {ORDER.map((o) => (
              <button
                key={o.id}
                className={active === o.id ? 'swap-icon active' : 'swap-icon'}
                onClick={() => setActive(o.id)}
                title={o.id}
              >
                <img src={o.icon} alt={o.id} />
              </button>
            ))}
          </div>
          <div className="swap-detail" id={active}>
            <h3>{cur.title}</h3>
            {cur.paras?.map((p, i) => <p key={i}>{p}</p>)}
          </div>
        </div>
      </section>
    </main>
  )
}
