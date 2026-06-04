import { useState, useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import LoadingScreen from './components/LoadingScreen'

import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Certifications from './components/Certifications'
import Achievements from './components/Achievements'
import Contact from './components/Contact'
import Footer from './components/Footer'
import BackToTop from './components/BackToTop'

export default function App() {
  const [loading, setLoading] = useState(true)
  const [isDark, setIsDark] = useState(true)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark)
    document.body.style.backgroundColor = isDark ? '#0f0f0f' : '#f5f5f5'
    document.body.style.color = isDark ? '#ffffff' : '#0f0f0f'
  }, [isDark])

  return (
    <>
      

      {/* Loading screen */}
      <AnimatePresence>
        {loading && <LoadingScreen onComplete={() => setLoading(false)} />}
      </AnimatePresence>

      {/* Main site */}
      <AnimatePresence>
        {!loading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className={`relative min-h-screen ${isDark ? 'bg-[#0f0f0f] text-white' : 'bg-[#f5f5f5] text-black'}`}
          >
            {/* Navbar */}
            <Navbar isDark={isDark} toggleTheme={() => setIsDark(d => !d)} />

            {/* Sections */}
            <main>
              <Hero isDark={isDark} />
              <About isDark={isDark} />
              <Skills isDark={isDark} />
              <Projects isDark={isDark} />
              <Certifications isDark={isDark} />
              <Achievements isDark={isDark} />
              <Contact isDark={isDark} />
            </main>

            {/* Footer */}
            <Footer isDark={isDark} />

            {/* Back to top */}
            <BackToTop />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
