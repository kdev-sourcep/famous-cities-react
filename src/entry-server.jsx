import React from 'react'
import { renderToString } from 'react-dom/server'
import { PageView } from './App.jsx'
import Header from './components/Header.jsx'
import RecentStrip from './components/RecentStrip.jsx'
import Footer from './components/Footer.jsx'

export function render(page) {
  return renderToString(
    <>
      <Header />
      {page.type === 'city' && <RecentStrip currentSlug={page.slug} />}
      <PageView page={page} />
      <Footer />
    </>
  )
}
