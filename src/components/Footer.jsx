import { Github, Linkedin, Mail } from 'lucide-react'
import { gmailCompose, links } from '../config/links'
import { navItems, profile } from '../data/content'

export default function Footer() {
  const ext = { target: '_blank', rel: 'noopener noreferrer' }
  const social = 'grid h-10 w-10 place-items-center rounded-xl border border-line bg-surface/50 transition hover:-translate-y-0.5 hover:border-accent/60'
  return (
    <footer className="border-t border-line py-12">
      <div className="container-x grid gap-10 md:grid-cols-[1.5fr_1fr_auto]">
        <div>
          <a href="#home" className="font-mono text-xl font-bold">{profile.initials}<span className="text-accent">.</span></a>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted">{profile.name} — {profile.roles.join(' · ')}. Building digital experiences and intelligent solutions from {profile.location}.</p>
        </div>
        <nav aria-label="Footer">
          <ul className="grid grid-cols-2 gap-x-6 gap-y-2 text-sm">
            {navItems.map((n) => <li key={n.id}><a href={`#${n.id}`} className="text-muted transition hover:text-fg">{n.label}</a></li>)}
          </ul>
        </nav>
        <div className="flex gap-3">
          <a href={links.github} {...ext} aria-label="GitHub" className={social}><Github size={17} /></a>
          <a href={links.linkedin} {...ext} aria-label="LinkedIn" className={social}><Linkedin size={17} /></a>
          <a href={gmailCompose()} {...ext} aria-label="Email" className={social}><Mail size={17} /></a>
        </div>
      </div>
      <p className="container-x mt-10 text-xs text-muted">© {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
    </footer>
  )
}
