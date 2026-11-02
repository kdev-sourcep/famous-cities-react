import React from 'react'
import pages from '../data/pages.json'
import { DonateSection } from './CityPage.jsx'

function Featured({ f }) {
  return (
    <section className="featured-city">
      <div className="sheet">
        <h2 className="city-title"><a href={`/${f.name.charAt(0) + f.name.slice(1).toLowerCase()}.html`}>{f.name}</a></h2>
        {f.img && <img className="city-map" src={`/${f.img}`} alt={`Map of ${f.name}`} />}
        {f.metro && (
          <>
            <h2 className="info-heading">POPULATION</h2>
            <h2 className="info-metro">{f.metro}</h2>
          </>
        )}
        {f.paras?.map((p, i) => <p key={i} className="info-blurb">{p}</p>)}
        {f.icons?.length > 0 && (
          <>
            <h2 className="info-heading">HIGHLIGHT RANKING</h2>
            <div className="rank-icons">
              {f.icons.map((i, k) => (
                <a key={k} href="/Best-City-Image-Swap.html" title={i.alt}>
                  <img src={`/${i.src}`} alt={i.alt} />
                </a>
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <main>
      <section className="hero-video">
        <div className="sheet">
          <div className="video-embed">
            <iframe src={pages.home_youtube} frameBorder="0" allowFullScreen title="Famous Cities video" />
          </div>
        </div>
      </section>
      <section className="other-cities-head">
        <div className="sheet">
          <h2 className="fun-facts-title">OTHER FAMOUS CITIES</h2>
        </div>
      </section>
      {pages.home_featured.map((f) => <Featured key={f.name} f={f} />)}
      <section className="newsletter-section">
        <div className="sheet">
          <h2>GET TRAVEL DEALS &amp; TIPS</h2>
          <p>Occasional emails with the best city guides, deals and fun facts. Unsubscribe anytime.</p>
        </div>
      </section>
      <section className="legend-section">
        <div className="sheet">
          <div className="legend-img">
            <img src="/images/Legend.png" alt="Legend of ranking icons" />
          </div>
        </div>
      </section>
      <DonateSection />
    </main>
  )
}
