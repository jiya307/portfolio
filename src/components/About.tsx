import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { GraduationCap, Award, Code, Layers, User } from 'lucide-react'

const stats = [
  { icon: <GraduationCap size={24} />, value: '8.92', label: 'CGPA', suffix: '', color: 'from-purple-500 to-purple-700' },
  { icon: <Award size={24} />, value: '6', label: 'Certifications', suffix: '+', color: 'from-cyan-500 to-cyan-700' },
  { icon: <Code size={24} />, value: '4', label: 'Projects', suffix: '+', color: 'from-purple-500 to-cyan-500' },
  { icon: <Layers size={24} />, value: '12', label: 'Technologies', suffix: '+', color: 'from-cyan-400 to-purple-500' },
]

const techStack = ['React.js', 'MERN Stack', 'Tailwind CSS', 'GSAP', 'TypeScript', 'Node.js']

export default function About({ isDark }: { isDark: boolean }) {
  const ref = useRef<HTMLElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section ref={ref} id="about" className="section-padding relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-purple-500/30 to-transparent" />

      <div className="container-custom">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <p className="font-mono text-sm text-purple-400 uppercase tracking-widest mb-3">
           about_me
          </p>
          <h2 className={`font-display text-4xl md:text-5xl font-bold ${isDark ? 'text-white' : 'text-black'}`}>
            Who I <span className="gradient-text">Am</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Text */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {/* Avatar placeholder */}
            <div className="relative mb-8 w-fit">
              <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-purple-600 to-cyan-500 flex items-center justify-center">
                <User size={36} className="text-white" />
              </div>
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
                className="absolute -inset-2 rounded-3xl border border-dashed border-purple-500/30"
              />
            </div>

            <h3 className={`font-display text-2xl font-bold mb-4 ${isDark ? 'text-white' : 'text-black'}`}>
              Jiya Kumari
            </h3>
            <p className="text-purple-400 font-mono text-sm mb-6">BCA Student @ GNIMT</p>

            <div className={`space-y-4 font-body leading-relaxed ${isDark ? 'text-white/65' : 'text-black/65'}`}>
              <p>
                I'm a passionate <span className="text-purple-400 font-medium">Full Stack Developer</span> and BCA
                student with a deep love for creating beautiful, performant web experiences. I thrive at the
                intersection of elegant design and clean code.
              </p>
              <p>
                My journey in web development has equipped me with strong skills in{' '}
                <span className="text-cyan-400 font-medium">React.js</span>,{' '}
                <span className="text-purple-400 font-medium">MERN Stack</span>, and modern UI frameworks like{' '}
                <span className="text-cyan-400 font-medium">Tailwind CSS</span> and{' '}
                <span className="text-purple-400 font-medium">GSAP</span>. I'm obsessed with responsive design and
                micro-interactions that make users smile.
              </p>
              <p>
                Currently pursuing BCA with a <span className="text-cyan-400 font-medium">CGPA of 8.92</span>, I
                balance academics with hands-on project building and continuous learning through certifications.
              </p>
            </div>

            {/* Tech badges */}
            <div className="flex flex-wrap gap-2 mt-8">
              {techStack.map((tech, i) => (
                <motion.span
                  key={tech}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: 0.4 + i * 0.1 }}
                  whileHover={{ scale: 1.1, y: -2 }}
                  className="px-4 py-1.5 rounded-full glass border border-purple-500/20 text-sm font-mono text-purple-300 cursor-default"
                >
                  {tech}
                </motion.span>
              ))}
            </div>
          </motion.div>

          {/* Right: Stats grid */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="grid grid-cols-2 gap-4"
          >
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.4 + i * 0.15 }}
                whileHover={{ y: -6, scale: 1.02 }}
                className="glass rounded-2xl p-6 border border-white/5 hover:border-purple-500/30 transition-all duration-300 group cursor-default"
              >
                <div className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${stat.color} mb-4 text-white group-hover:scale-110 transition-transform duration-300`}>
                  {stat.icon}
                </div>
                <div className={`font-display text-4xl font-bold mb-1 ${isDark ? 'text-white' : 'text-black'}`}>
                  {stat.value}
                  <span className="gradient-text">{stat.suffix}</span>
                </div>
                <p className={`font-body text-sm ${isDark ? 'text-white/50' : 'text-black/50'}`}>
                  {stat.label}
                </p>
              </motion.div>
            ))}

            {/* Quote card */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.9 }}
              className="col-span-2 glass rounded-2xl p-6 border border-cyan-500/10 hover:border-cyan-500/30 transition-colors duration-300"
            >
              <div className="flex gap-3">
                <span className="text-4xl text-cyan-500/40 font-serif leading-none">"</span>
                <p className={`font-body italic ${isDark ? 'text-white/50' : 'text-black/50'} text-sm leading-relaxed`}>
                  Code is not just syntax — it's the art of solving real problems with elegance and precision.
                </p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
