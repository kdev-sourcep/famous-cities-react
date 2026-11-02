import React from 'react'
import pages from '../data/pages.json'

export default function Privacy() {
  return <main dangerouslySetInnerHTML={{ __html: pages.privacy }} />
}
