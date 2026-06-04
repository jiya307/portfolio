import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Trophy, Star, Zap } from 'lucide-react'

const achievements = [
  {
    icon: <Trophy size={28} />,
    title: 'Top 5 Academic Achiever',
    description:
      'Secured a position in the top 5 students academically in my BCA program, maintaining a CGPA of 8.92 through consistent dedication and hard work.',
    year: '2023–24',
    color: 'from-yellow-500 to-amber-600',
    glow: 'rgba(245,158,11,0.2)',
    tag: 'Academic Excellence',
  },
  {
    icon: <Star size={28} />,
    title: 'College Sales Fest Award',
    description:
      'Recognized and awarded at the College Sales Fest for outstanding performance, demonstrating leadership, communication skills, and entrepreneurial thinking.',
    year: '2024',
    color: 'from-purple-500 to-pink-600',
    glow: 'rgba(139,92,246,0.2)',
    tag: 'Award',
  },
  {
    icon: <Zap size={28} />,
    title: 'Sports & Technical Events',
    description:
      'Active participant in both inter-college sports competitions and technical events, showcasing versatility, teamwork, and enthusiasm beyond academics.',
    year: '2023–24',
    color: 'from-cyan-500 to-blue-600',
    glow: 'rgba(6,182,212,0.2)',
    tag: 'Extracurricular',
  },
]

export default function Achievements({ isDark }: { isDark: boolean }) {
  const ref = useRef<HTMLElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section ref={ref} id="achievements" className="section-padding relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-purple-500/30 to-transparent" />

      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-purple-500/3 blur-[100px]" />
      </div>

      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <p className="font-mono text-sm text-purple-400 uppercase tracking-widest mb-3">
          achievements
          </p>
          <h2 className={`font-display text-4xl md:text-5xl font-bold ${isDark ? 'text-white' : 'text-black'}`}>
            Key <span className="gradient-text">Achievements</span>
          </h2>
          <p className={`font-body mt-4 max-w-lg mx-auto ${isDark ? 'text-white/50' : 'text-black/50'}`}>
            Milestones and recognitions that mark my journey
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative max-w-3xl mx-auto">
          {/* Vertical line */}
          <motion.div
            initial={{ scaleY: 0 }}
            animate={isInView ? { scaleY: 1 } : {}}
            transition={{ duration: 1, delay: 0.3 }}
            className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-purple-500/50 via-cyan-500/50 to-transparent origin-top"
          />

          <div className="space-y-10">
            {achievements.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.7, delay: i * 0.2 + 0.3 }}
                className={`relative flex items-start gap-8 ${
                  i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                } flex-row pl-16 md:pl-0`}
              >
                {/* Node on line */}
                <div
                  className="absolute left-8 md:left-1/2 top-6 -translate-x-1/2 w-4 h-4 rounded-full border-2 border-purple-500 bg-[#0f0f0f] z-10"
                  style={{ boxShadow: `0 0 12px ${item.glow}` }}
                />

                {/* Spacer for desktop */}
                <div className="hidden md:block flex-1" />

                {/* Card */}
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className="flex-1 glass rounded-2xl p-6 border border-white/5 hover:border-purple-500/30 transition-all duration-300 group cursor-default"
                  style={{ boxShadow: `0 4px 40px ${item.glow}` }}
                >
                  <div className="flex items-start gap-4 mb-4">
                    <div className={`p-3 rounded-xl bg-gradient-to-br ${item.color} text-white flex-shrink-0 group-hover:scale-110 transition-transform`}>
                      {item.icon}
                    </div>
                    <div>
                      <div className="flex items-center gap-2 flex-wrap mb-1">
                        <span className="px-2.5 py-0.5 rounded-full bg-purple-500/15 text-purple-400 text-xs font-mono border border-purple-500/20">
                          {item.tag}
                        </span>
                        <span className={`text-xs font-mono ${isDark ? 'text-white/30' : 'text-black/30'}`}>
                          {item.year}
                        </span>
                      </div>
                      <h3 className={`font-display font-bold text-lg ${isDark ? 'text-white' : 'text-black'}`}>
                        {item.title}
                      </h3>
                    </div>
                  </div>
                  <p className={`font-body text-sm leading-relaxed ${isDark ? 'text-white/55' : 'text-black/55'}`}>
                    {item.description}
                  </p>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
