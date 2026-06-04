import { motion } from 'framer-motion'
import { Github, Linkedin, Heart } from 'lucide-react'

export default function Footer({ isDark }: { isDark: boolean }) {
  const year = new Date().getFullYear()

  return (
    <footer className={`relative py-10 border-t ${isDark ? 'border-white/5' : 'border-black/5'}`}>
      <div className="container-custom">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <motion.div whileHover={{ scale: 1.05 }} className="font-display font-bold text-xl">
            <span className="gradient-text">JK</span>
            <span className={`${isDark ? 'text-white/40' : 'text-black/40'} text-sm ml-1`}>.dev</span>
          </motion.div>

          {/* Copyright */}
          <p className={`font-body text-sm flex items-center gap-1.5 ${isDark ? 'text-white/30' : 'text-black/30'}`}>
            © {year} Jiya Kumari · Made with{' '}
            </p>

          {/* Social */}
          <div className="flex items-center gap-3">
            {[
              { icon: <Github size={18} />, href: 'https://github.com/' },
              { icon: <Linkedin size={18} />, href: 'https://linkedin.com/' },
            ].map((s, i) => (
              <motion.a
                key={i}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.2, y: -2 }}
                className={`p-2 rounded-lg glass border border-white/5 hover:border-purple-500/30 transition-colors ${isDark ? 'text-white/40 hover:text-white' : 'text-black/40 hover:text-black'}`}
              >
                {s.icon}
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
