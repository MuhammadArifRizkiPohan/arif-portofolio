import { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useSpring, useMotionValue, useReducedMotion, animate, useInView } from 'framer-motion'
import { ArrowUp, Download, Moon, Sun } from 'lucide-react'
import { links } from '../../config/links'
import { useFileExists } from '../../hooks'

export function Reveal({ children, delay = 0, y = 24, className = '', as = 'div' }) {
  const reduce = useReducedMotion()
  const Tag = motion[as]
  return (
    <Tag
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Tag>
  )
}

export function SectionHeading({ eyebrow, title, subtitle }) {
  return (
    <Reveal className="mb-14 max-w-2xl">
      <p className="mb-3 font-mono text-xs uppercase tracking-[0.25em] text-accent">{eyebrow}</p>
      <h2 className="text-3xl font-bold tracking-tight sm:text-5xl">{title}</h2>
      {subtitle && <p className="mt-4 text-lg leading-relaxed text-muted">{subtitle}</p>}
    </Reveal>
  )
}

export function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 28, restDelta: 0.001 })
  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-gradient-to-r from-accent2 via-accent to-fuchsia-400"
    />
  )
}

export function BackToTop() {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const on = () => setShow(window.scrollY > 700)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  return (
    <button
      type="button"
      aria-label="Back to top"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className={`glass fixed bottom-6 right-6 z-40 grid h-12 w-12 place-items-center rounded-full border border-line shadow-lg transition-all duration-300 hover:-translate-y-1 hover:border-accent/60 ${
        show ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0'
      }`}
      tabIndex={show ? 0 : -1}
    >
      <ArrowUp size={18} />
    </button>
  )
}

export function ThemeToggle({ theme, onToggle }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
      className="grid h-10 w-10 place-items-center rounded-xl border border-line bg-surface/50 transition hover:border-accent/60 hover:bg-surface"
    >
      {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
    </button>
  )
}

/** Soft ring + dot cursor. Desktop (fine pointer) only; native cursor is hidden but interactive elements react. */
export function CustomCursor() {
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const sx = useSpring(x, { stiffness: 500, damping: 40, mass: 0.4 })
  const sy = useSpring(y, { stiffness: 500, damping: 40, mass: 0.4 })
  const [active, setActive] = useState(false)
  const [hover, setHover] = useState(false)
  const reduce = useReducedMotion()

  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    if (!fine || reduce) return
    document.body.classList.add('has-cursor')
    const move = (e) => {
      x.set(e.clientX); y.set(e.clientY); setActive(true)
      setHover(!!e.target.closest?.('a,button,[role="button"],input,textarea,select,label'))
    }
    const leave = () => setActive(false)
    window.addEventListener('mousemove', move)
    document.addEventListener('mouseleave', leave)
    return () => {
      document.body.classList.remove('has-cursor')
      window.removeEventListener('mousemove', move)
      document.removeEventListener('mouseleave', leave)
    }
  }, [x, y, reduce])

  if (!active) return null
  return (
    <>
      <motion.div aria-hidden="true" style={{ x, y }} className="pointer-events-none fixed left-0 top-0 z-[100] -ml-[3px] -mt-[3px] h-1.5 w-1.5 rounded-full bg-accent" />
      <motion.div
        aria-hidden="true"
        style={{ x: sx, y: sy }}
        className="pointer-events-none fixed left-0 top-0 z-[99]"
      >
        <div className={`-ml-4 -mt-4 h-8 w-8 rounded-full border border-accent/70 transition-all duration-200 ${hover ? 'scale-[1.7] bg-accent/10' : ''}`} />
      </motion.div>
    </>
  )
}

export function CvButton({ className = 'btn-ghost', children = 'Download CV' }) {
  const exists = useFileExists(links.cv)
  if (!exists) {
    return (
      <button type="button" disabled className={`${className} cursor-not-allowed opacity-60`} title={`Add the PDF to /public${links.cv} to enable this button`}>
        <Download size={16} /> CV coming soon
      </button>
    )
  }
  return (
    <a href={links.cv} download className={className}>
      <Download size={16} /> {children}
    </a>
  )
}

/** Card with a cursor-following glow. */
export function SpotlightCard({ children, className = '', ...rest }) {
  const ref = useRef(null)
  const onMove = (e) => {
    const r = ref.current.getBoundingClientRect()
    ref.current.style.setProperty('--mx', `${e.clientX - r.left}px`)
    ref.current.style.setProperty('--my', `${e.clientY - r.top}px`)
  }
  return (
    <div ref={ref} onMouseMove={onMove} className={`card group relative overflow-hidden ${className}`} {...rest}>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: 'radial-gradient(360px circle at var(--mx) var(--my), rgb(var(--accent) / 0.16), transparent 60%)' }}
      />
      <div className="relative h-full">{children}</div>
    </div>
  )
}

export function CountUp({ to, decimals = 0, suffix = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })
  const [v, setV] = useState(0)
  useEffect(() => {
    if (!inView) return
    const c = animate(0, to, { duration: 1.4, ease: 'easeOut', onUpdate: (n) => setV(n) })
    return () => c.stop()
  }, [inView, to])
  return <span ref={ref}>{v.toFixed(decimals)}{suffix}</span>
}
