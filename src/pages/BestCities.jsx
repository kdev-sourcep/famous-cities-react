import React from 'react'
import pages from '../data/pages.json'

export default function BestCities() {
  return <main dangerouslySetInnerHTML={{ __html: pages.best_cities }} />
}
