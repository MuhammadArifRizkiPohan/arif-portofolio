import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ExternalLink, Eye, Github, X } from 'lucide-react'
import { projectLinks } from '../config/links'
import { projectCategories, projects } from '../data/content'
import { Reveal, SectionHeading, SpotlightCard } from './ui'
import ProjectThumb from './ui/ProjectThumb'

const ext = { target: '_blank', rel: 'noopener noreferrer' }

function ProjectModal({ project, onClose }) {
  const closeRef = useRef(null)
  const lnk = projectLinks[project.id] || {}
  useEffect(() => {
    const prev = document.activeElement
    closeRef.current?.focus()
    document.body.style.overflow = 'hidden'
    const esc = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', esc)
    return () => { window.removeEventListener('keydown', esc); document.body.style.overflow = ''; prev?.focus?.() }
  }, [onClose])

  return (
    <motion.div className="fixed inset-0 z-[70] grid place-items-center p-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} aria-hidden="true" />
      <motion.div
        role="dialog" aria-modal="true" aria-labelledby="modal-title"
        initial={{ opacity: 0, y: 30, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 20, scale: 0.97 }}
        className="no-scrollbar relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-line bg-surface shadow-2xl"
      >
        <div className="aspect-[16/7] overflow-hidden"><ProjectThumb art={project.art} /></div>
        <button ref={closeRef} type="button" onClick={onClose} aria-label="Close project details" className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-black/50 text-white backdrop-blur transition hover:bg-black/70"><X size={16} /></button>
        <div className="p-6 sm:p-8">
          <div className="mb-3 flex flex-wrap items-center gap-2">
            {project.categories.map((c) => <span key={c} className="chip !text-accent">{c}</span>)}
            {project.status && (
              <span className="chip !border-amber-400/30 !bg-amber-400/10 !text-amber-600 dark:!text-amber-300">
                <span className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full bg-amber-400" />
                {project.status}
              </span>
            )}
          </div>
          <h3 id="modal-title" className="text-2xl font-bold tracking-tight">{project.title}</h3>
          <p className="mt-3 leading-relaxed text-muted">{project.description}</p>
          <p className="mt-6 font-mono text-xs uppercase tracking-widest text-muted">Tech stack</p>
          <div className="mt-3 flex flex-wrap gap-2">{project.tech.map((t) => <span key={t} className="chip">{t}</span>)}</div>
          <div className="mt-8 flex flex-wrap gap-3">
            {lnk.github && <a href={lnk.github} {...ext} className="btn-ghost"><Github size={16} /> GitHub Repository</a>}
            {lnk.demo && <a href={lnk.demo} {...ext} className="btn-primary"><ExternalLink size={16} /> Live Demo</a>}
            {lnk.details && <a href={lnk.details} {...ext} className="btn-ghost"><ExternalLink size={16} /> Full Details</a>}
          </div>
          {!lnk.github && !lnk.demo && !lnk.details && (
            <p className="mt-6 text-sm text-muted">
              {project.status
                ? 'This internal project is currently in active development. Public repository and live demo links are not available.'
                : <>Repository and demo links will appear here once they are added to <code className="font-mono text-accent">src/config/links.js</code>.</>}
            </p>
          )}
        </div>
      </motion.div>
    </motion.div>
  )
}

function ProjectCard({ project, onOpen }) {
  const lnk = projectLinks[project.id] || {}
  return (
    <SpotlightCard className="flex h-full flex-col transition-all duration-300 hover:-translate-y-1.5 hover:border-accent/40 hover:shadow-2xl hover:shadow-accent/10">
      <div className="relative aspect-[16/9] overflow-hidden border-b border-line">
        <div className="h-full w-full transition-transform duration-700 group-hover:scale-105"><ProjectThumb art={project.art} /></div>
        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
          {project.categories.map((c) => <span key={c} className="rounded-full bg-black/55 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur">{c}</span>)}
        </div>
        {project.status && (
          <span className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-amber-400/40 bg-black/65 px-2.5 py-1 text-[11px] font-medium text-amber-300 backdrop-blur">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-400 opacity-75" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-amber-400" />
            </span>
            {project.status}
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-xl font-semibold leading-snug tracking-tight">{project.title}</h3>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{project.description}</p>
        <div className="mt-5 flex flex-wrap gap-1.5">{project.tech.map((t) => <span key={t} className="chip">{t}</span>)}</div>
        <div className="mt-6 flex flex-wrap gap-2.5">
          <button type="button" onClick={() => onOpen(project)} className="btn-primary !px-4 !py-2.5" aria-label={`View project: ${project.title}`}><Eye size={15} /> View Project</button>
          {lnk.github && <a href={lnk.github} {...ext} className="btn-ghost !px-4 !py-2.5" aria-label={`GitHub repository for ${project.title}`}><Github size={15} /> GitHub</a>}
          {lnk.demo && <a href={lnk.demo} {...ext} className="btn-ghost !px-4 !py-2.5" aria-label={`Live demo of ${project.title}`}><ExternalLink size={15} /> Live Demo</a>}
        </div>
      </div>
    </SpotlightCard>
  )
}

export default function Projects() {
  const [cat, setCat] = useState('All Projects')
  const [selected, setSelected] = useState(null)
  const list = cat === 'All Projects' ? projects : projects.filter((p) => p.categories.includes(cat))

  return (
    <section id="projects" aria-labelledby="projects-title" className="section">
      <div className="container-x">
        <SectionHeading eyebrow="03 — Projects" title={<span id="projects-title">Featured work.</span>} subtitle="A selection of web, AI, computer vision and data projects." />
        <Reveal>
          <div role="group" aria-label="Filter projects by category" className="mb-10 flex flex-wrap gap-2">
            {projectCategories.map((c) => (
              <button
                key={c} type="button" aria-pressed={cat === c} onClick={() => setCat(c)}
                className={`rounded-full border px-4 py-2 text-sm font-medium transition ${cat === c ? 'border-transparent bg-gradient-to-r from-accent2 to-accent text-white shadow-lg shadow-accent/30' : 'border-line bg-surface/50 text-muted hover:border-accent/50 hover:text-fg'}`}
              >{c}</button>
            ))}
          </div>
        </Reveal>

        <motion.ul layout className="grid gap-6 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {list.map((p) => (
              <motion.li key={p.id} layout initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} transition={{ duration: 0.3 }}>
                <ProjectCard project={p} onOpen={setSelected} />
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
        {list.length === 0 && <p className="text-muted">No projects in this category yet.</p>}
      </div>
      <AnimatePresence>{selected && <ProjectModal project={selected} onClose={() => setSelected(null)} />}</AnimatePresence>
    </section>
  )
}

