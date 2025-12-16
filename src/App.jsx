import React, { useEffect } from 'react'
import { motion } from 'framer-motion'
import Hero from './components/Hero'
import Greeting from './components/Greeting'
import Calendar from './components/Calendar'
import Gallery from './components/Gallery'
import Location from './components/Location'
import Contact from './components/Contact'
import Guestbook from './components/Guestbook'
import Account from './components/Account'
import RSVP from './components/RSVP'
import ShareButtons from './components/ShareButtons'
import Footer from './components/Footer'
import BGMPlayer from './components/BGMPlayer'
import { initializeTables } from './lib/supabase'

function App() {
  // 앱 초기화 시 테이블 초기화
  useEffect(() => {
    initializeTables()
  }, [])

  return (
    <div className="min-h-screen bg-wedding-cream">
      <BGMPlayer />
      <div className="max-w-md mx-auto min-h-screen bg-white overflow-hidden">
        <Hero />
        <Greeting />
        <Calendar />
        <Gallery />
        <Location />
        <Account />
        <Contact />
        <Guestbook />
        <ShareButtons />
        <Footer />
      </div>
    </div>
  )
}

export default App
