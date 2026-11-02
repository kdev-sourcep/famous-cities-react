import React from 'react'
import pages from '../data/pages.json'

export default function SpeedTour() {
  return <main dangerouslySetInnerHTML={{ __html: pages.speed_tour }} />
}
