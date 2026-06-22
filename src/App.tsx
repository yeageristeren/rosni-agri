import React, { useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom'
import { Header } from '@/components/sections/Header'
import { Footer } from '@/components/sections/Footer'
import { Home } from '@/pages/Home'
import { About } from '@/pages/About'
import { Solutions } from '@/pages/Solutions'
import { Impact } from '@/pages/Impact'
import { Careers } from '@/pages/Careers'
import { News } from '@/pages/News'
import { Contact } from '@/pages/Contact'

// Helper component to scroll to top on route change (ignoring hash links which are managed in-page)
const ScrollToTop: React.FC = () => {
  const { pathname, hash } = useLocation()
  
  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0)
    }
  }, [pathname, hash])
  
  return null
}

function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="flex flex-col min-h-screen bg-pure-white font-roboto text-near-black antialiased selection:bg-cyan-blue/20">
        <Header />
        
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/solutions" element={<Solutions />} />
            <Route path="/impact" element={<Impact />} />
            <Route path="/careers" element={<Careers />} />
            <Route path="/news" element={<News />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        
        <Footer />
      </div>
    </Router>
  )
}

export default App
