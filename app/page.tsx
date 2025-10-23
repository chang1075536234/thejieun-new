'use client'

import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import Business from '@/components/Business'
import Gallery from '@/components/Gallery'
import Location from '@/components/Location'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Business />
      <Gallery />
      <Location />
      <Footer />
    </>
  )
}

