import React, { useState } from 'react'
import BookingWidget from '../components/BookingWidget.jsx'

function SpeedBanner() {
  return (
    <div className="speed-banner">
      <span>⚡ IShowSpeed streamed live from here.</span>{' '}
      <a href="/speed-tour.html">See his full world tour →</a>
    </div>
  )
}

function HeroVideo({ src }) {
  if (!src) return null
  return (
    <section className="hero-video">
      <div className="sheet">
        <video controls preload="metadata">
          <source src={`/${src}`} type="video/mp4" />
          Your browser does not support HTML5 video.
        </video>
      </div>
    </section>
  )
}

function InfoBlock({ city }) {
  const icons = city.rank_icons || []
  return (
    <section className="info-block">
      <div className="sheet">
        <h2 className="city-title">{city.name.toUpperCase()}</h2>
        {city.map && <img className="city-map" src={`/${city.map}`} alt={`Map of ${city.name}`} />}
        {city.metro && (
          <>
            <h2 className="info-heading">POPULATION</h2>
            <h2 className="info-metro">{city.metro}</h2>
          </>
        )}
        {city.blurb && <p className="info-blurb">{city.blurb}</p>}
        <h2 className="info-heading">HIGHLIGHT RANKING</h2>
        <div className="rank-icons">
          {icons.map((i, k) => (
            <a key={k} href="/Best-City-Image-Swap.html" title={i.alt}>
              <img src={`/${i.src}`} alt={i.alt} />
            </a>
          ))}
        </div>
        <div className="social-icons">
          {city.social?.facebook && (
            <a href={city.social.facebook} target="_blank" rel="noopener" title="Facebook" className="soc fb">f</a>
          )}
          {city.social?.twitter && (
            <a href={city.social.twitter} target="_blank" rel="noopener" title="Twitter" className="soc tw">t</a>
          )}
          {city.social?.wikipedia && (
            <a href={city.social.wikipedia} target="_blank" rel="noopener" title="Wikipedia" className="soc wiki">
              <img src="/images/gmail.png" alt="Wikipedia" />
            </a>
          )}
        </div>
        <h2 className="methodology">Methodology</h2>
      </div>
    </section>
  )
}

function Description({ paras }) {
  if (!paras?.length) return null
  return (
    <section className="desc-section">
      <div className="sheet">
        {paras.map((p, i) => <p key={i}>{p}</p>)}
      </div>
    </section>
  )
}

function PlanTrip({ city }) {
  return (
    <section className="plan-trip">
      <div className="sheet">
        <h2>PLAN YOUR {city.name.toUpperCase()} TRIP</h2>
        <div className="rule" />
        <p className="plan-sub">Book hotels, tours, and activities in {city.name}</p>
        {city.trip_links?.length > 0 && (
          <div className="quick-links">
            {city.trip_links.map((l) => (
              <a key={l.href} href={l.href} target="_blank" rel="sponsored noopener noreferrer" className="quick-btn">
                {l.label}
              </a>
            ))}
          </div>
        )}
        <BookingWidget city={city.data_city || city.name} />
        <p className="commission-note">
          * We may earn a commission when you book through our links at no extra cost to you
        </p>
      </div>
    </section>
  )
}

function TopThings({ city }) {
  if (!city.top_things?.length) return null
  return (
    <section className="top-things-section">
      <div className="sheet">
        <h2 className="top-things-heading">TOP THINGS TO BOOK IN {city.name.toUpperCase()}</h2>
        <p className="top-things-sub">Popular tours and tickets — compare prices and book ahead to skip the lines.</p>
        <div className="top-grid">
          {city.top_things.map((t) => (
            <div className="top-card" key={t.title}>
              <div className="top-icon">{t.icon}</div>
              <h3 className="top-title">{t.title}</h3>
              <p className="top-desc">{t.desc}</p>
              <div className="top-links">
                {t.links.map((l) => (
                  <a key={l.href} className="book-btn" href={l.href} target="_blank" rel="sponsored noopener noreferrer">{l.label}</a>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function FunFacts({ facts }) {
  if (!facts?.length) return null
  return (
    <>
      <section className="fun-facts-head">
        <div className="sheet">
          <h1 className="fun-facts-title">FUN FACTS</h1>
        </div>
      </section>
      <section className="fun-facts">
        <div className="sheet">
          {facts.map((f, i) => (
            <div className="fact-card" key={i}>
              <h4>{f.title}</h4>
              <h3>{f.body}</h3>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}

const LEGEND_LINKS = [
  ['people', '4%', '33%', '32%', '27%'],
  ['location', '34%', '33%', '24%', '27%'],
  ['promotion', '58%', '32%', '30%', '27%'],
  ['prosperity', '4%', '61%', '32%', '30%'],
  ['programming', '30%', '61%', '30%', '30%'],
  ['product', '60%', '61%', '30%', '30%'],
]

function Legend({ src }) {
  return (
    <section className="legend-section">
      <div className="sheet">
        <div className="legend-img">
          <img src={`/${src}`} alt="Legend of ranking icons" />
          {LEGEND_LINKS.map(([id, left, top, width, height]) => (
            <a key={id} href={`/Best-City-Image-Swap.html#${id}`} title={id[0].toUpperCase() + id.slice(1)} aria-label={id} style={{ left, top, width, height }} />
          ))}
        </div>
      </div>
    </section>
  )
}

function RandomFact({ city }) {
  const [fact, setFact] = useState(`Click the button to discover a random fact about ${city.name}!`)
  const [picked, setPicked] = useState(false)
  const show = () => {
    const f = city.random_facts[Math.floor(Math.random() * city.random_facts.length)]
    if (f) { setFact(f); setPicked(true) }
  }
  if (!city.random_facts?.length) return null
  return (
    <section className="random-fact">
      <div className="sheet">
        <h2>RANDOM {city.name.toUpperCase()} FACT</h2>
        <p className={picked ? 'fact-text active' : 'fact-text'}>{fact}</p>
        <button className="fact-btn" onClick={show}>Show Random Fact</button>
      </div>
    </section>
  )
}

function Faq({ items, city }) {
  if (!items?.length) return null
  return (
    <section className="faq-section">
      <div className="sheet">
        <h2 className="faq-heading">{city.name} — Frequently asked questions</h2>
        {items.map((f) => (
          <details className="faq-item" key={f.q}>
            <summary>{f.q}</summary>
            <p>{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  )
}

export function DonateSection() {
  return (
    <section className="donate-section">
      <div className="sheet">
        <h2>Enjoying Famous Cities?</h2>
        <p className="donate-text">
          If these guides helped you plan a trip—or just daydream about one—you can say thanks with a coffee. It helps me explore and write about even more cities.
        </p>
        <div className="donate-buttons">
          <a className="gofundme-btn" href="https://www.gofundme.com/u/449cc7ab-f127-441f-88f5-152479fd5bc6" target="_blank" rel="noopener">❤️ Support on GoFundMe</a>
          <a className="donate-btn" href="mailto:YOUR_EMAIL@gmail.com?subject=Supporting%20Famous%20Cities" target="_blank" rel="noopener">☕ Buy Me a Coffee</a>
        </div>
      </div>
    </section>
  )
}

export default function CityPage({ city }) {
  return (
    <main>
      {city.speed_banner && <SpeedBanner />}
      <HeroVideo src={city.video} />
      <InfoBlock city={city} />
      <Description paras={city.description} />
      <PlanTrip city={city} />
      <TopThings city={city} />
      <FunFacts facts={city.fun_facts} />
      <Legend src={city.legend} />
      <RandomFact city={city} />
      <Faq items={city.faq} city={city} />
      <DonateSection />
    </main>
  )
}
