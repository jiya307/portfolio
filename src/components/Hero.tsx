import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { Github, Linkedin, Download, ChevronDown, Code2, Sparkles } from 'lucide-react'
import { gsap } from 'gsap'

const typingTexts = [
  'Full Stack Developer',
  'React.js Enthusiast',
  'MERN Stack Builder',
  'UI/UX Craftsman',
  'BCA Student',
]

export default function Hero({ isDark }: { isDark: boolean }) {
  const [typedText, setTypedText] = useState('')
  const [textIndex, setTextIndex] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)
  const heroRef = useRef<HTMLElement>(null)
  const floatingRef = useRef<HTMLDivElement>(null)

  // Typing animation
  useEffect(() => {
    const current = typingTexts[textIndex]
    const speed = isDeleting ? 50 : 100

    const timeout = setTimeout(() => {
      if (!isDeleting) {
        setTypedText(current.slice(0, typedText.length + 1))
        if (typedText === current) {
          setTimeout(() => setIsDeleting(true), 1500)
        }
      } else {
        setTypedText(current.slice(0, typedText.length - 1))
        if (typedText === '') {
          setIsDeleting(false)
          setTextIndex(i => (i + 1) % typingTexts.length)
        }
      }
    }, speed)

    return () => clearTimeout(timeout)
  }, [typedText, isDeleting, textIndex])

  // GSAP floating elements
  useEffect(() => {
    if (!floatingRef.current) return
    const shapes = floatingRef.current.querySelectorAll('.floating-shape')
    shapes.forEach((shape, i) => {
      gsap.to(shape, {
        y: `${-20 - i * 8}px`,
        x: `${(i % 2 === 0 ? 1 : -1) * 10}px`,
        rotation: i % 2 === 0 ? 15 : -15,
        duration: 3 + i * 0.5,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        delay: i * 0.3,
      })
    })
  }, [])

  const scrollToNext = () => {
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
      id="hero"
    >
      {/* Background Glow Blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: [0.15, 0.25, 0.15] }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-purple-600/20 blur-[100px]"
        />
        <motion.div
          animate={{ scale: [1.2, 1, 1.2], opacity: [0.1, 0.2, 0.1] }}
          transition={{ duration: 10, repeat: Infinity }}
          className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-cyan-500/20 blur-[100px]"
        />
        <motion.div
          animate={{ scale: [1, 1.3, 1], x: [0, 30, 0], y: [0, -20, 0] }}
          transition={{ duration: 12, repeat: Infinity }}
          className="absolute top-1/2 right-1/3 w-64 h-64 rounded-full bg-purple-400/10 blur-[80px]"
        />
      </div>

     
       
      {/* Grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(139,92,246,0.5) 1px, transparent 1px),
            linear-gradient(90deg, rgba(139,92,246,0.5) 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px',
        }}
      />

      {/* Main Content */}
      <div className="container-custom relative z-10 text-center">
       
        {/* Name */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: [0.23, 1, 0.32, 1] }}
          className="mb-4"
        >
          <p className={`font-body text-lg mb-2 ${isDark ? 'text-white/50' : 'text-black/50'}`}>
            Hi, I'm
          </p>
          <h1 className="font-display text-6xl md:text-8xl lg:text-9xl font-bold leading-none">
            <span className="gradient-text">Jiya</span>
            <br />
            <span className={isDark ? 'text-white' : 'text-black'}>Kumari</span>
          </h1>
        </motion.div>

        {/* Typing text */}
        <div className="mb-8">
  <p className="text-2xl text-cyan-400 font-semibold">
    Full Stack Developer
  </p>
</div>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
          className={`font-body text-base md:text-lg max-w-2xl mx-auto mb-10 leading-relaxed ${isDark ? 'text-white/50' : 'text-black/50'}`}
        >
          BCA student passionate about crafting beautiful, performant web experiences.
          Specialized in <span className="text-purple-400 font-medium">React.js</span>,{' '}
          <span className="text-cyan-400 font-medium">MERN Stack</span>, and modern UI design.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1 }}
          className="flex flex-wrap items-center justify-center gap-4 mb-12"
        >
          <motion.a
            href="#projects"
            onClick={e => { e.preventDefault(); document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' }) }}
            whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(139,92,246,0.4)' }}
            whileTap={{ scale: 0.95 }}
            className="group px-8 py-3.5 rounded-2xl bg-gradient-to-r from-purple-600 to-cyan-500 text-white font-display font-semibold relative overflow-hidden"
          >
            <span className="relative z-10 flex items-center gap-2">
              View Projects
              <motion.span animate={{ x: [0, 4, 0] }} transition={{ duration: 1.5, repeat: Infinity }}>
                →
              </motion.span>
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-purple-700 to-cyan-600 opacity-0 group-hover:opacity-100 transition-opacity" />
          </motion.a>

          <motion.a
            href="/jiya_Resume.pdf"
            download
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={`flex items-center gap-2 px-8 py-3.5 rounded-2xl glass font-display font-semibold border border-purple-500/30 hover:border-purple-500/60 transition-colors ${isDark ? 'text-white' : 'text-black'}`}
          >
            <Download size={18} />
            Download CV
          </motion.a>

          <motion.a
            href="#contact"
            onClick={e => { e.preventDefault(); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }) }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={`px-8 py-3.5 rounded-2xl glass font-display font-semibold border border-cyan-500/30 hover:border-cyan-500/60 transition-colors ${isDark ? 'text-white' : 'text-black'}`}
          >
            Contact Me
          </motion.a>
        </motion.div>

        {/* Social Links */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.3 }}
          className="flex items-center justify-center gap-5 mb-16"
        >
          {[
            { icon: <Github size={20} />, href: 'https://github.com/', label: 'GitHub', color: 'hover:text-white hover:border-white/30' },
            { icon: <Linkedin size={20} />, href: 'https://linkedin.com/', label: 'LinkedIn', color: 'hover:text-blue-400 hover:border-blue-400/30' },
          ].map(s => (
            <motion.a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.15, y: -3 }}
              whileTap={{ scale: 0.9 }}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl glass border border-white/10 text-white/50 transition-all duration-300 font-body text-sm ${s.color}`}
            >
              {s.icon}
              {s.label}
            </motion.a>
          ))}
        </motion.div>

        {/* Scroll indicator */}
        <motion.button
          onClick={scrollToNext}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, y: [0, 8, 0] }}
          transition={{ delay: 1.5, y: { duration: 2, repeat: Infinity } }}
          className={`flex flex-col items-center gap-2 mx-auto ${isDark ? 'text-white/30 hover:text-white/60' : 'text-black/30 hover:text-black/60'} transition-colors cursor-pointer`}
        >
          <span className="text-xs font-mono uppercase tracking-widest">Scroll</span>
          <ChevronDown size={20} />
        </motion.button>
      </div>
    </section>
  )
}
