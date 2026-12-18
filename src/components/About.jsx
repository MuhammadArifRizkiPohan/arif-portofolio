import { GraduationCap, Layers, Eye, BarChart3, Sparkles } from 'lucide-react'
import { highlights, profile } from '../data/content'
import { Reveal, SectionHeading, SpotlightCard } from './ui'

const icons = { GraduationCap, Layers, Eye, BarChart3, Sparkles }

export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="section">
      <div className="container-x">
        <SectionHeading title={<span id="about-title">Engineering with curiosity.</span>} />
        <div className="grid items-start gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-12">
          <Reveal className="space-y-5 text-lg leading-relaxed text-muted">
            <p>
              I am a Computer Science graduate from {profile.education.school}. My work focuses on AI Engineering, Data Science, and Data Analytics, leveraging Python to develop machine learning models, build data-driven solutions, and transform complex datasets into meaningful insights.
            </p>
            <p>
              My technical background also extends to Full-Stack Development, building web applications using Python, Node.js, Laravel, and React. I enjoy combining data, artificial intelligence, and software engineering to create practical, scalable solutions that address real-world problems.
            </p>
          </Reveal>

          <ul className="space-y-3">
            {highlights.map((h, i) => {
              const Icon = icons[h.icon]
              return (
                <li key={h.text}>
                  <Reveal delay={0.06 * i}>
                    <SpotlightCard className="p-4 transition-transform duration-300 hover:-translate-y-0.5 hover:border-accent/40">
                      <div className="flex items-start gap-3.5 text-sm leading-relaxed text-fg/90 sm:text-base">
                        <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-line bg-accent/10 text-accent">
                          <Icon size={16} />
                        </span>
                        <span className="pt-0.5">{h.text}</span>
                      </div>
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
