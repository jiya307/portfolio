import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

interface Skill {
  name: string
  level: number
  icon: string
  color: string
  category: string
}

const skills: Skill[] = [
  { name: 'HTML5', level: 95, icon: '🌐', color: '#e34c26', category: 'Frontend' },
  { name: 'CSS3', level: 90, icon: '🎨', color: '#264de4', category: 'Frontend' },
  { name: 'JavaScript', level: 85, icon: '⚡', color: '#f7df1e', category: 'Frontend' },
  { name: 'React.js', level: 88, icon: '⚛️', color: '#61dafb', category: 'Frontend' },
  { name: 'TypeScript', level: 75, icon: '📘', color: '#3178c6', category: 'Frontend' },
  { name: 'Tailwind CSS', level: 92, icon: '💨', color: '#06b6d4', category: 'Frontend' },
  { name: 'GSAP', level: 70, icon: '✨', color: '#88ce02', category: 'Animation' },
  { name: 'Node.js', level: 78, icon: '🟢', color: '#8cc84b', category: 'Backend' },
  { name: 'Express.js', level: 75, icon: '🚀', color: '#000000', category: 'Backend' },
  { name: 'MongoDB', level: 72, icon: '🍃', color: '#4db33d', category: 'Database' },
  { name: 'Git & GitHub', level: 85, icon: '🔧', color: '#f05032', category: 'Tools' },
  { name: 'WordPress', level: 68, icon: '📝', color: '#21759b', category: 'CMS' },
]

const categories = ['All', 'Frontend', 'Backend', 'Database', 'Tools', 'Animation', 'CMS']

function SkillCard({ skill, index, isDark }: { skill: Skill; index: number; isDark: boolean }) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-50px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.07 }}
      whileHover={{ y: -8, scale: 1.02 }}
      className="glass rounded-2xl p-5 border border-white/5 hover:border-purple-500/30 transition-all duration-300 group cursor-default"
      style={{ '--skill-color': skill.color } as React.CSSProperties}
    >
      {/* Icon & Name */}
      <div className="flex items-center gap-3 mb-4">
        <div
          className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl group-hover:scale-110 transition-transform duration-300"
          style={{ background: `${skill.color}20`, border: `1px solid ${skill.color}30` }}
        >
          {skill.icon}
        </div>
        <div>
          <h3 className={`font-display font-semibold text-sm ${isDark ? 'text-white' : 'text-black'}`}>
            {skill.name}
          </h3>
          <p className="text-xs font-mono text-white/30">{skill.category}</p>
        </div>
        <div className="ml-auto">
          <span
            className="font-mono text-sm font-bold"
            style={{ color: skill.color }}
          >
            {skill.level}%
          </span>
        </div>
      </div>

      {/* Progress bar */}
      <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={isInView ? { width: `${skill.level}%` } : { width: 0 }}
          transition={{ duration: 1.2, delay: index * 0.07 + 0.3, ease: [0.23, 1, 0.32, 1] }}
          className="h-full rounded-full"
          style={{
            background: `linear-gradient(90deg, ${skill.color}80, ${skill.color})`,
            boxShadow: `0 0 10px ${skill.color}40`,
          }}
        />
      </div>

      {/* Hover glow */}
      <div
        className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
        style={{ boxShadow: `inset 0 0 30px ${skill.color}08` }}
      />
    </motion.div>
  )
}

export default function Skills({ isDark }: { isDark: boolean }) {
  const ref = useRef<HTMLElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section ref={ref} id="skills" className="section-padding relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent" />

      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <p className="font-mono text-sm text-cyan-400 uppercase tracking-widest mb-3">
           skills
          </p>
          <h2 className={`font-display text-4xl md:text-5xl font-bold ${isDark ? 'text-white' : 'text-black'}`}>
            Technical <span className="gradient-text">Skills</span>
          </h2>
          <p className={`font-body mt-4 max-w-lg mx-auto ${isDark ? 'text-white/50' : 'text-black/50'}`}>
            A curated set of tools and technologies I use to bring ideas to life
          </p>
        </motion.div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {skills.map((skill, i) => (
            <SkillCard key={skill.name} skill={skill} index={i} isDark={isDark} />
          ))}
        </div>

        {/* Bottom stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8 }}
          className="mt-12 grid grid-cols-3 gap-6 max-w-lg mx-auto text-center"
        >
          {[
            { value: '12+', label: 'Technologies' },
            { value: '1yr+', label: 'Experience' },
            { value: '100%', label: 'Dedication' },
          ].map(item => (
            <div key={item.label}>
              <div className="font-display text-2xl font-bold gradient-text">{item.value}</div>
              <div className={`font-body text-sm ${isDark ? 'text-white/40' : 'text-black/40'}`}>{item.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
