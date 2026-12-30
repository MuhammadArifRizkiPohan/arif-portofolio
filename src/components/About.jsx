import { BrainCircuit, BarChart3, Layers, LineChart } from 'lucide-react'
import { highlights, profile } from '../data/content'
import { Reveal, SectionHeading, SpotlightCard } from './ui'

const icons = { BrainCircuit, BarChart3, Layers, LineChart }

export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="section">
      <div className="container-x">
        <SectionHeading title={<span id="about-title">Engineering with curiosity.</span>} />
        <div className="grid gap-8 lg:grid-cols-2 lg:items-stretch lg:gap-12">
          <Reveal className="flex flex-col justify-center space-y-5 text-lg leading-relaxed text-muted">
            <p>
              I am a Computer Science graduate from {profile.education.school}. My work focuses on AI Engineering, Data Science, and Data Analytics, leveraging Python to develop machine learning models, build data-driven solutions, and transform complex datasets into meaningful insights.
            </p>
            <p>
              My technical background also extends to Full-Stack Development, building web applications using Python, Node.js, Laravel, and React. I enjoy combining data, artificial intelligence, and software engineering to create practical, scalable solutions that address real-world problems.
            </p>
          </Reveal>

          <ul className="grid h-full grid-cols-1 gap-4 sm:grid-cols-2">
            {highlights.map((h, i) => {
              const Icon = icons[h.icon]
              return (
                <li key={h.title} className="h-full">
                  <Reveal delay={0.06 * i} className="h-full">
                    <SpotlightCard className="h-full p-5 transition-transform duration-300 hover:-translate-y-0.5 hover:border-accent/40">
                      <div className="flex items-center gap-3">
                        <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-line bg-accent/10 text-accent">
                          <Icon size={16} />
                        </span>
                        <h3 className="text-sm font-semibold tracking-tight text-fg sm:text-[15px]">{h.title}</h3>
                      </div>
                      <p className="mt-2.5 text-xs leading-relaxed text-muted sm:text-[13px]">{h.text}</p>
                    </SpotlightCard>
                  </Reveal>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </section>
  )
}
