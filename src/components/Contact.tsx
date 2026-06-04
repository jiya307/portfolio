import { useRef, useState } from 'react'
import emailjs from'@emailjs/browser';

import { motion, useInView } from 'framer-motion'
import { Mail, Phone, MapPin, Github, Linkedin, Send, CheckCircle } from 'lucide-react'

export default function Contact({ isDark }: { isDark: boolean }) {
  const ref = useRef<HTMLElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const [formState, setFormState] = useState({ name: '', email: '', message: '' })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault()
  setLoading(true)

  try {
    await emailjs.send(
  import.meta.env.VITE_EMAILJS_SERVICE_ID,
  import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
  {
    from_name: formState.name,
    from_email: formState.email,
    message: formState.message,
  },
  import.meta.env.VITE_EMAILJS_PUBLIC_KEY
)

    setSubmitted(true)
    setFormState({
      name: '',
      email: '',
      message: '',
    })
  } catch (error) {
    console.log(error)
    alert('Failed to send message')
  }

  setLoading(false)
}

  const contactInfo = [
    { icon: <Mail size={18} />, label: 'Email', value: 'jiya.kumari@email.com', href: 'mailto:jiya.kumari@email.com' },
    { icon: <Phone size={18} />, label: 'Phone', value: '+91 98765 43210', href: 'tel:+919876543210' },
    { icon: <MapPin size={18} />, label: 'Location', value: 'Punjab, India', href: '#' },
  ]

  return (
    <section ref={ref} id="contact" className="section-padding relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent" />

      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-purple-500/8 blur-[120px] rounded-full" />
        <div className="absolute top-1/4 right-1/4 w-64 h-64 bg-cyan-500/8 blur-[100px] rounded-full" />
      </div>

      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <p className="font-mono text-sm text-cyan-400 uppercase tracking-widest mb-3">
           contact.
          </p>
          <h2 className={`font-display text-4xl md:text-5xl font-bold ${isDark ? 'text-white' : 'text-black'}`}>
            Let's <span className="gradient-text">Connect</span>
          </h2>
          <p className={`font-body mt-4 max-w-lg mx-auto ${isDark ? 'text-white/50' : 'text-black/50'}`}>
            Have a project in mind or want to collaborate? I'd love to hear from you.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-10">
          {/* Left: Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-2 space-y-6"
          >
            <div>
              <h3 className={`font-display text-xl font-bold mb-2 ${isDark ? 'text-white' : 'text-black'}`}>
                Get in touch
              </h3>
              <p className={`font-body text-sm ${isDark ? 'text-white/50' : 'text-black/50'}`}>
                I'm currently available for freelance work, internships, and full-time opportunities.
              </p>
            </div>

            {/* Contact details */}
            <div className="space-y-3">
              {contactInfo.map((item, i) => (
                <motion.a
                  key={item.label}
                  href={item.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.3 + i * 0.1 }}
                  whileHover={{ x: 4 }}
                  className={`flex items-center gap-4 p-4 rounded-xl glass border border-white/5 hover:border-purple-500/30 transition-all duration-300 group`}
                >
                  <div className="p-2 rounded-lg bg-gradient-to-br from-purple-500/20 to-cyan-500/20 text-purple-400 group-hover:scale-110 transition-transform">
                    {item.icon}
                  </div>
                  <div>
                    <p className={`text-xs font-mono mb-0.5 ${isDark ? 'text-white/30' : 'text-black/30'}`}>{item.label}</p>
                    <p className={`text-sm font-medium ${isDark ? 'text-white/70' : 'text-black/70'}`}>{item.value}</p>
                  </div>
                </motion.a>
              ))}
            </div>

            {/* Social */}
            <div>
              <p className={`text-sm font-mono mb-3 ${isDark ? 'text-white/30' : 'text-black/30'}`}>Find me on</p>
              <div className="flex gap-3">
                {[
                  { icon: <Github size={20} />, href: 'https://github.com/', label: 'GitHub' },
                  { icon: <Linkedin size={20} />, href: 'https://linkedin.com/', label: 'LinkedIn' },
                ].map(s => (
                  <motion.a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.1, y: -2 }}
                    whileTap={{ scale: 0.9 }}
                    className={`flex items-center gap-2 px-4 py-2.5 rounded-xl glass border border-white/10 hover:border-purple-500/30 transition-all text-sm font-medium ${isDark ? 'text-white/60 hover:text-white' : 'text-black/60 hover:text-black'}`}
                  >
                    {s.icon} {s.label}
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right: Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="lg:col-span-3"
          >
            <div className="glass rounded-3xl p-8 border border-white/5">
              {submitted ? (
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="flex flex-col items-center justify-center h-64 gap-4"
                >
                  <motion.div
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 0.5 }}
                  >
                    <CheckCircle size={56} className="text-green-400" />
                  </motion.div>
                  <h3 className={`font-display text-xl font-bold ${isDark ? 'text-white' : 'text-black'}`}>
                    Message Sent!
                  </h3>
                  <p className={`font-body text-sm text-center ${isDark ? 'text-white/50' : 'text-black/50'}`}>
                    Thanks for reaching out! I'll get back to you soon.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  {/* Name & Email row */}
                  <div className="grid sm:grid-cols-2 gap-4">
                    {[
                      { field: 'name', label: 'Your Name', type: 'text', placeholder: 'Jiya Kumari' },
                      { field: 'email', label: 'Email Address', type: 'email', placeholder: 'jiya@email.com' },
                    ].map(f => (
                      <div key={f.field} className="group">
                        <label className={`block text-xs font-mono mb-2 ${isDark ? 'text-white/40' : 'text-black/40'}`}>
                          {f.label}
                        </label>
                        <input
                          type={f.type}
                          placeholder={f.placeholder}
                          value={formState[f.field as keyof typeof formState]}
                          onChange={e => setFormState(prev => ({ ...prev, [f.field]: e.target.value }))}
                          required
                          className={`w-full px-4 py-3 rounded-xl text-sm font-body transition-all duration-300 outline-none
                            border focus:border-purple-500/60 focus:shadow-[0_0_20px_rgba(139,92,246,0.15)]
                            ${isDark
                              ? 'bg-white/5 border-white/10 text-white placeholder-white/20'
                              : 'bg-black/5 border-black/10 text-black placeholder-black/30'
                            }`}
                        />
                      </div>
                    ))}
                  </div>

                  {/* Message */}
                  <div>
                    <label className={`block text-xs font-mono mb-2 ${isDark ? 'text-white/40' : 'text-black/40'}`}>
                      Message
                    </label>
                    <textarea
                      placeholder="Hi Jiya, I'd love to collaborate on..."
                      value={formState.message}
                      onChange={e => setFormState(prev => ({ ...prev, message: e.target.value }))}
                      required
                      rows={5}
                      className={`w-full px-4 py-3 rounded-xl text-sm font-body transition-all duration-300 outline-none resize-none
                        border focus:border-purple-500/60 focus:shadow-[0_0_20px_rgba(139,92,246,0.15)]
                        ${isDark
                          ? 'bg-white/5 border-white/10 text-white placeholder-white/20'
                          : 'bg-black/5 border-black/10 text-black placeholder-black/30'
                        }`}
                    />
                  </div>

                  {/* Submit */}
                  <motion.button
                    type="submit"
                    disabled={loading}
                    whileHover={{ scale: 1.02, boxShadow: '0 0 30px rgba(139,92,246,0.4)' }}
                    whileTap={{ scale: 0.97 }}
                    className="w-full py-4 rounded-xl bg-gradient-to-r from-purple-600 to-cyan-500 text-white font-display font-semibold flex items-center justify-center gap-2 disabled:opacity-70 transition-opacity"
                  >
                    {loading ? (
                      <>
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                          className="w-5 h-5 rounded-full border-2 border-white/30 border-t-white"
                        />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send size={18} />
                        Send Message
                      </>
                    )}
                  </motion.button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
