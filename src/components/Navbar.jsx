import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { navItems, profile } from '../data/content'
import { useActiveSection } from '../hooks'
import { CvButton, ThemeToggle } from './ui'

const ids = navItems.map((n) => n.id)

export default function Navbar({ theme, onToggleTheme }) {
  const active = useActiveSection(ids)
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const esc = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', esc)
    return () => { window.removeEventListener('keydown', esc); document.body.style.overflow = '' }
  }, [open])

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled || open ? 'glass border-b border-line' : ''}`}>
      <nav aria-label="Primary" className="container-x flex h-16 items-center justify-between">
        <a href="#home" className="group flex items-center gap-2 font-mono text-lg font-bold tracking-tight" aria-label="ARP — back to top">
          <span className="grid h-9 w-9 place-items-center rounded-lg bg-gradient-to-br from-accent2 to-accent text-xs text-white shadow-[0_0_20px_-4px_rgb(var(--accent))] transition group-hover:scale-105">
            A
          </span>
          <span>{profile.initials}<span className="text-accent">.</span></span>
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {navItems.map((n) => (
            <li key={n.id}>
              <a
                href={`#${n.id}`}
                aria-current={active === n.id ? 'true' : undefined}
                className={`relative rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${active === n.id ? 'text-fg' : 'text-muted hover:text-fg'}`}
              >
                {active === n.id && <motion.span layoutId="nav-pill" className="absolute inset-0 -z-10 rounded-lg bg-fg/[0.07]" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />}
                {n.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
          <div className="hidden lg:block"><CvButton className="btn-primary !px-4 !py-2.5">Resume</CvButton></div>
          <button
            type="button"
            className="grid h-10 w-10 place-items-center rounded-xl border border-line bg-surface/50 lg:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'calc(100vh - 4rem)' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden lg:hidden"
          >
            <ul className="container-x flex flex-col gap-1 py-6">
              {navItems.map((n, i) => (
                <motion.li key={n.id} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.05 * i }}>
                  <a
                    href={`#${n.id}`}
                    onClick={() => setOpen(false)}
                    className={`block rounded-xl px-4 py-4 text-2xl font-semibold ${active === n.id ? 'bg-fg/[0.06] text-fg' : 'text-muted'}`}
                  >
                    {n.label}
                  </a>
                </motion.li>
              ))}
              <li className="mt-4 px-4"><CvButton className="btn-primary w-full">Download Resume</CvButton></li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
