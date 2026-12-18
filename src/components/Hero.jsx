import { ArrowRight, Github, Linkedin, MapPin } from 'lucide-react'
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from 'framer-motion'
import { links } from '../config/links'
import { profile } from '../data/content'
import { useTyping } from '../hooks'
import { CvButton } from './ui'
import ParticleField from './ParticleField'

const ext = { target: '_blank', rel: 'noopener noreferrer' }

function CodeCard() {
  const reduce = useReducedMotion()
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [7, -7]), { stiffness: 150, damping: 18 })
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-9, 9]), { stiffness: 150, damping: 18 })
  const onMove = (e) => {
    if (reduce) return
    const r = e.currentTarget.getBoundingClientRect()
    mx.set((e.clientX - r.left) / r.width - 0.5); my.set((e.clientY - r.top) / r.height - 0.5)
  }
  const reset = () => { mx.set(0); my.set(0) }
  const k = 'text-accent', s = 'text-emerald-400', c = 'text-muted/70'

  return (
    <div className="relative mx-auto w-full max-w-md" style={{ perspective: 1000 }} onMouseMove={onMove} onMouseLeave={reset}>
      <div aria-hidden="true" className="absolute -inset-10 rounded-full bg-gradient-to-tr from-accent2/30 via-accent/25 to-transparent blur-3xl" />
      <motion.div style={{ rotateX: rx, rotateY: ry, transformStyle: 'preserve-3d' }} className="relative">
        <div className="glass overflow-hidden rounded-2xl border border-line shadow-2xl shadow-accent/10">
          <div className="flex items-center gap-2 border-b border-line px-4 py-3">
            <span className="h-3 w-3 rounded-full bg-red-400/80" /><span className="h-3 w-3 rounded-full bg-yellow-400/80" /><span className="h-3 w-3 rounded-full bg-green-400/80" />
            <span className="ml-3 font-mono text-xs text-muted">engineer.py</span>
          </div>
          <pre className="overflow-hidden whitespace-pre-wrap p-5 font-mono text-[13px] leading-7" aria-label="Python code snippet describing the developer">
<code>
<span className={c}># building intelligent solutions</span>{'\n'}
<span className={k}>class</span> <span className="text-accent2">Engineer</span>:{'\n'}
{'    '}name = <span className={s}>"Arif Pohan"</span>{'\n'}
{'    '}stack = [<span className={s}>"Python"</span>, <span className={s}>"JavaScript"</span>,{'\n'}
{'             '}<span className={s}>"Laravel"</span>]{'\n'}
{'    '}focus = [<span className={s}>"AI Engineering"</span>,{'\n'}
{'             '}<span className={s}>"Fullstack Development"</span>,{'\n'}
{'             '}<span className={s}>"Data Science &amp; Analytics"</span>]{'\n'}
{'\n'}
{'    '}<span className={k}>def</span> <span className="text-accent2">build</span>(self, idea):{'\n'}
{'        '}<span className={k}>return</span> idea.ship(){'\n'}
</code>
          </pre>
        </div>
        <motion.div style={{ translateZ: 50 }} className="absolute -right-3 -top-5 animate-float rounded-xl border border-line bg-surface/90 px-3 py-2 font-mono text-xs shadow-lg backdrop-blur sm:-right-8">
          <span className="text-accent">●</span> 
        </motion.div>
        <motion.div style={{ translateZ: 60 }} className="absolute -bottom-5 -left-3 animate-float rounded-xl border border-line bg-surface/90 px-3 py-2 font-mono text-xs shadow-lg backdrop-blur [animation-delay:-3s] sm:-left-8">
          <span className="text-accent2">●</span> 
        </motion.div>
      </motion.div>
    </div>
  )
}

export default function Hero() {
  const typed = useTyping(profile.roles)
  return (
    <section id="home" aria-labelledby="hero-title" className="relative flex min-h-screen items-center overflow-hidden pb-20 pt-32">
      <div aria-hidden="true" className="grid-bg absolute inset-0" />
      <div aria-hidden="true" className="absolute -top-40 left-1/2 h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-accent/20 blur-[140px]" />
      <ParticleField />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-bg to-transparent" />

      <div className="container-x relative grid items-center gap-16 lg:grid-cols-[1.15fr_1fr]">
        <div>
    

          <motion.h1 id="hero-title" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1, duration: 0.7 }} className="text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl xl:text-7xl">
            Building Digital Experiences &amp; <span className="text-gradient">Intelligent Solutions.</span>
          </motion.h1>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.7 }}>
            <p className="mt-7 text-xl font-semibold sm:text-2xl">{profile.name}</p>
            <p className="mt-2 flex h-8 items-center font-mono text-base text-accent sm:text-lg" aria-live="off">
              <span aria-hidden="true">&gt;&nbsp;</span>
              <span>{typed}</span>
              <span aria-hidden="true" className="ml-0.5 inline-block h-5 w-[2px] animate-blink bg-accent" />
              <span className="sr-only">{profile.roles.join(', ')}</span>
            </p>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">{profile.intro}</p>
            <p className="mt-4 flex items-center gap-1.5 text-sm text-muted"><MapPin size={14} /> {profile.location}</p>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.7 }} className="mt-9 flex flex-wrap gap-3">
            <a href="#projects" className="btn-primary">View My Projects <ArrowRight size={16} /></a>
            <CvButton />
            <a href={links.github} {...ext} className="btn-ghost"><Github size={16} /> GitHub</a>
            <a href={links.linkedin} {...ext} className="btn-ghost"><Linkedin size={16} /> LinkedIn</a>
          </motion.div>
        </div>

        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.35, duration: 0.8 }} className="hidden sm:block">
          <CodeCard />
        </motion.div>
      </div>
    </section>
  )
}
