import { useState } from 'react'
import { AnimatePresence, LayoutGroup, motion } from 'framer-motion'
import { skillCategories, skills } from '../data/content'
import { Reveal, SectionHeading, SpotlightCard } from './ui'

export default function Skills() {
  const [cat, setCat] = useState('All')
  const list = cat === 'All' ? skills : skills.filter((s) => s.cat === cat)

  return (
    <section id="skills" aria-labelledby="skills-title" className="section">
      <div aria-hidden="true" className="absolute inset-x-0 top-1/3 -z-10 mx-auto h-72 max-w-3xl rounded-full bg-accent2/10 blur-[120px]" />
      <div className="container-x">
        <SectionHeading
          eyebrow="02 — Skills"
          title={<span id="skills-title">Technical toolkit.</span>}
          subtitle="Python sits at the center of my work in AI, machine learning, data processing and backend development."
        />

        <Reveal>
          <div role="group" aria-label="Filter skills by category" className="mb-10 flex flex-wrap gap-2">
            {skillCategories.map((c) => (
              <button
                key={c}
                type="button"
                aria-pressed={cat === c}
                onClick={() => setCat(c)}
                className={`rounded-full border px-4 py-2 text-sm font-medium transition ${
                  cat === c ? 'border-transparent bg-gradient-to-r from-accent2 to-accent text-white shadow-lg shadow-accent/30' : 'border-line bg-surface/50 text-muted hover:border-accent/50 hover:text-fg'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </Reveal>

        <LayoutGroup>
          <motion.ul layout className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            <AnimatePresence mode="popLayout">
              {list.map((s) => (
                <motion.li
                  key={s.name}
                  layout
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.92 }}
                  transition={{ duration: 0.25 }}
                  className={s.featured ? 'col-span-2' : ''}
                >
                  <SpotlightCard className="h-full p-5 transition-transform duration-300 hover:-translate-y-1 hover:border-accent/40">
                    <div className="flex items-center gap-4">
                      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-accent2/20 to-accent/20 text-accent ring-1 ring-accent/20 transition group-hover:scale-110 group-hover:rotate-3">
                        <s.icon size={20} />
                      </span>
                      <div className="min-w-0">
                        <p className="truncate font-semibold">{s.name}</p>
                        <p className="truncate text-xs text-muted">{s.featured ? s.note : s.cat}</p>
                      </div>
                    </div>
                  </SpotlightCard>
                </motion.li>
              ))}
            </AnimatePresence>
          </motion.ul>
        </LayoutGroup>
      </div>
    </section>
  )
}
