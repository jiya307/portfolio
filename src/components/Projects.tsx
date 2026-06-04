import { useRef, useState } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { ExternalLink, Github, Eye } from 'lucide-react'

interface Project {
  title: string
  description: string
  tech: string[]
  gradient: string
  emoji: string
  github: string
  live: string
  type: string
}

const projects: Project[] = [
  {
    title: 'Netflix Landing Page Clone',
    description:
      'A pixel-perfect clone of Netflix\'s landing page with responsive design, hero section animations, FAQ accordion, and immersive visual effects.',
    tech: ['HTML5', 'CSS3', 'JavaScript', 'GSAP'],
    gradient: 'from-red-600 via-red-900 to-black',
    emoji: '🎬',
    github: 'https://github.com/',
    live: '#',
    type: 'Clone',
  },
  {
    title: 'Personal Portfolio Website',
    description:
      'My own portfolio built with React.js, TypeScript, Tailwind CSS, and Framer Motion featuring dark/light mode, glassmorphism, and scroll animations.',
    tech: ['React.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
    gradient: 'from-purple-700 via-purple-900 to-black',
    emoji: '💼',
    github: 'https://github.com/',
    live: '#',
    type: 'Personal',
  },
  {
    title: 'K27 Website Clone',
    description:
      'A premium brand website clone showcasing advanced CSS animations, smooth page transitions, and luxury e-commerce UI patterns.',
    tech: ['HTML5', 'CSS3', 'JavaScript', 'GSAP'],
    gradient: 'from-amber-700 via-amber-900 to-black',
    emoji: '🏷️',
    github: 'https://github.com/',
    live: '#',
    type: 'Clone',
  },
  {
    title: 'Assign Ease',
    description:
      'A full-stack MERN application for assignment management enabling students and teachers to create, assign, submit, and track academic tasks in real time.',
    tech: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'Tailwind CSS'],
    gradient: 'from-cyan-700 via-cyan-900 to-black',
    emoji: '📚',
    github: 'https://github.com/',
    live: '#',
    type: 'MERN App',
  },
]

function ProjectCard({ project, index, isDark }: { project: Project; index: number; isDark: boolean }) {
  const [hovered, setHovered] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-50px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.15, ease: [0.23, 1, 0.32, 1] }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      whileHover={{ y: -12 }}
      className="relative rounded-3xl overflow-hidden border border-white/8 group cursor-default"
      style={{ background: 'rgba(255,255,255,0.02)' }}
    >
      {/* Gradient Preview Area */}
      <div className={`relative h-52 bg-gradient-to-br ${project.gradient} overflow-hidden`}>
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.span
            animate={{ scale: hovered ? 1.3 : 1, rotate: hovered ? 10 : 0 }}
            transition={{ type: 'spring', stiffness: 300 }}
            className="text-8xl filter drop-shadow-2xl"
          >
            {project.emoji}
          </motion.span>
        </div>

        {/* Overlay on hover */}
        <AnimatePresence>
          {hovered && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center gap-4"
            >
              <motion.a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.05 }}
                whileHover={{ scale: 1.1 }}
                onClick={e => e.stopPropagation()}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white text-black text-sm font-semibold"
              >
                <Eye size={16} /> Live Demo
              </motion.a>
              <motion.a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.1 }}
                whileHover={{ scale: 1.1 }}
                onClick={e => e.stopPropagation()}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl glass border border-white/20 text-white text-sm font-semibold"
              >
                <Github size={16} /> Code
              </motion.a>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Type badge */}
        <div className="absolute top-4 left-4">
          <span className="px-3 py-1 rounded-full bg-black/50 backdrop-blur-sm text-white/70 text-xs font-mono border border-white/10">
            {project.type}
          </span>
        </div>

        {/* Gradient border bottom */}
        <motion.div
          animate={{ width: hovered ? '100%' : '0%' }}
          className="absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-purple-500 to-cyan-500"
          transition={{ duration: 0.3 }}
        />
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className={`font-display font-bold text-lg mb-2 ${isDark ? 'text-white' : 'text-black'}`}>
          {project.title}
        </h3>
        <p className={`font-body text-sm leading-relaxed mb-4 ${isDark ? 'text-white/50' : 'text-black/50'}`}>
          {project.description}
        </p>

        {/* Tech stack */}
        <div className="flex flex-wrap gap-2 mb-5">
          {project.tech.map(t => (
            <span
              key={t}
              className="px-3 py-1 rounded-full text-xs font-mono bg-purple-500/10 text-purple-300 border border-purple-500/20"
            >
              {t}
            </span>
          ))}
        </div>

        {/* Action buttons */}
        <div className="flex items-center gap-3">
          <a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-sm font-medium text-cyan-400 hover:text-cyan-300 transition-colors"
          >
            <ExternalLink size={15} /> Live Demo
          </a>
          <span className={`${isDark ? 'text-white/20' : 'text-black/20'}`}>|</span>
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className={`flex items-center gap-1.5 text-sm font-medium transition-colors ${isDark ? 'text-white/50 hover:text-white' : 'text-black/50 hover:text-black'}`}
          >
            <Github size={15} /> GitHub
          </a>
        </div>
      </div>
    </motion.div>
  )
}

export default function Projects({ isDark }: { isDark: boolean }) {
  const ref = useRef<HTMLElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section ref={ref} id="projects" className="section-padding relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-purple-500/30 to-transparent" />

      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <p className="font-mono text-sm text-purple-400 uppercase tracking-widest mb-3">
            projects
          </p>
          <h2 className={`font-display text-4xl md:text-5xl font-bold ${isDark ? 'text-white' : 'text-black'}`}>
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className={`font-body mt-4 max-w-lg mx-auto ${isDark ? 'text-white/50' : 'text-black/50'}`}>
            Things I've built — hover over cards to see live demo and code
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-2 gap-6">
          {projects.map((project, i) => (
            <ProjectCard key={project.title} project={project} index={i} isDark={isDark} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8 }}
          className="text-center mt-12"
        >
          <a
            href="https://github.com/"
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center gap-2 font-body text-sm transition-colors ${isDark ? 'text-white/40 hover:text-white' : 'text-black/40 hover:text-black'}`}
          >
            <Github size={16} />
            View all projects on GitHub
            <ExternalLink size={14} />
          </a>
        </motion.div>
      </div>
    </section>
  )
}
