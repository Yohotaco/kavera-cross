import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Manifesto from './components/Manifesto'
import Schedule from './components/Schedule'
import Modalities from './components/Modalities'
import Contact from './components/Contact'
import Footer from './components/Footer'
import WhatsAppFloat from './components/WhatsAppFloat'

export default function App() {
  return (
    <div className="min-h-screen bg-[#080808]">
      <Navbar />
      <Hero />
      <Manifesto />
      <Schedule />
      <Modalities />
      <Contact />
      <Footer />
      <WhatsAppFloat />
    </div>
  )
}
