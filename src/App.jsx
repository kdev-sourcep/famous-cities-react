import React, { useEffect } from 'react'
import Header from './components/Header.jsx'
import RecentStrip from './components/RecentStrip.jsx'
import Footer from './components/Footer.jsx'
import CityPage from './pages/CityPage.jsx'
import Home from './pages/Home.jsx'
import Cities from './pages/Cities.jsx'
import Support from './pages/Support.jsx'
import Privacy from './pages/Privacy.jsx'
import SpeedTour from './pages/SpeedTour.jsx'
import BestCities from './pages/BestCities.jsx'
import ImageSwap from './pages/ImageSwap.jsx'
import cities from './data/cities.json'

export function useTheme() {
  useEffect(() => {
    try {
      if (localStorage.getItem('fc_theme') === 'light') {
        document.documentElement.setAttribute('data-theme', 'light')
      }
    } catch (e) {}
  }, [])
}

export function PageView({ page }) {
  switch (page.type) {
    case 'city': {
      const city = cities.find((c) => c.slug === page.slug)
      return city ? <CityPage city={city} /> : <Cities />
    }
    case 'home': return <Home />
    case 'cities': return <Cities />
    case 'support': return <Support />
    case 'privacy': return <Privacy />
    case 'speed-tour': return <SpeedTour />
    case 'best-cities': return <BestCities />
    case 'image-swap': return <ImageSwap />
    default: return <Home />
  }
}

export default function App({ page }) {
  useTheme()
  return (
    <>
      <Header />
      {page.type === 'city' && <RecentStrip currentSlug={page.slug} />}
      <PageView page={page} />
      <Footer />
    </>
  )
}
