import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { BadgeCheck, ExternalLink } from 'lucide-react'

const certifications = [
  {
    title: 'HTML5 Fundamentals',
    issuer: 'Infosys Springboard',
    date: '2023',
    color: 'from-orange-500 to-orange-700',
    icon: '🌐',
    verify: '#',
  },
  {
    title: 'Full Stack Development',
    issuer: 'Infosys Springboard',
    date: '2023',
    color: 'from-purple-500 to-purple-700',
    icon: '⚡',
    verify: '#',
  },
  {
    title: 'Moodle Certification',
    issuer: 'GNIMT',
    date: '2023',
    color: 'from-blue-500 to-blue-700',
    icon: '🎓',
    verify: '#',
  },
  {
    title: 'JavaScript Essentials',
    issuer: 'Infosys Springboard',
    date: '2024',
    color: 'from-yellow-500 to-yellow-700',
    icon: '⚡',
    verify: '#',
  },
  {
    title: 'Full Stack Development',
    issuer: 'Novitech',
    date: '2024',
    color: 'from-cyan-500 to-cyan-700',
    icon: '🚀',
    verify: '#',
  },
  {
    title: 'GitHub Copilot',
    issuer: 'Simple Learning',
    date: '2024',
    color: 'from-green-500 to-green-700',
    icon: '🤖',
    verify: '#',
  },
]

export default function Certifications({ isDark }: { isDark: boolean }) {
  const ref = useRef<HTMLElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section ref={ref} id="certifications" className="section-padding relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent" />

      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <p className="font-mono text-sm text-cyan-400 uppercase tracking-widest mb-3">
            certifications
          </p>
          <h2 className={`font-display text-4xl md:text-5xl font-bold ${isDark ? 'text-white' : 'text-black'}`}>
            My <span className="gradient-text">Certifications</span>
          </h2>
          <p className={`font-body mt-4 max-w-lg mx-auto ${isDark ? 'text-white/50' : 'text-black/50'}`}>
            Industry-recognized credentials that validate my skills
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {certifications.map((cert, i) => (
            <motion.div
              key={`${cert.title}-${cert.issuer}`}
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="glass rounded-2xl p-6 border border-white/5 hover:border-purple-500/30 transition-all duration-300 group cursor-default relative overflow-hidden"
            >
              {/* Background gradient subtle */}
              <div className={`absolute inset-0 bg-gradient-to-br ${cert.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`} />

              {/* Top row */}
              <div className="flex items-start justify-between mb-4 relative z-10">
                <div
                  className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${cert.color} flex items-center justify-center text-2xl group-hover:scale-110 transition-transform duration-300`}
                >
                  {cert.icon}
                </div>
                <div className="flex items-center gap-1.5">
                  <BadgeCheck size={16} className="text-green-400" />
                  <span className="text-green-400 text-xs font-mono">Verified</span>
                </div>
              </div>

              {/* Content */}
              <h3 className={`font-display font-bold text-base mb-1 relative z-10 ${isDark ? 'text-white' : 'text-black'}`}>
                {cert.title}
              </h3>
              <p className="text-purple-400 text-sm font-body mb-1 relative z-10">{cert.issuer}</p>
              <p className={`text-xs font-mono mb-4 relative z-10 ${isDark ? 'text-white/30' : 'text-black/30'}`}>
                Issued {cert.date}
              </p>

              {/* Verify link */}
              <a
                href={cert.verify}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-1.5 text-xs font-mono transition-colors relative z-10 ${isDark ? 'text-white/30 hover:text-white/70' : 'text-black/30 hover:text-black/70'}`}
              >
                <ExternalLink size={12} />
                View Certificate
              </a>

              {/* Bottom gradient line */}
              <motion.div
                animate={{ width: '0%' }}
                whileHover={{ width: '100%' }}
                className={`absolute bottom-0 left-0 h-0.5 bg-gradient-to-r ${cert.color}`}
                transition={{ duration: 0.3 }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
