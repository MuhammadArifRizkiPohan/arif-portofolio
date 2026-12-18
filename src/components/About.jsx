import { GraduationCap, Layers, Eye, BarChart3, Sparkles } from 'lucide-react'
import { highlights, profile, stats } from '../data/content'
import { CountUp, Reveal, SectionHeading, SpotlightCard } from './ui'

const icons = { GraduationCap, Layers, Eye, BarChart3, Sparkles }

export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="section">
      <div className="container-x">
        <SectionHeading  title={<span id="about-title">Engineering with curiosity.</span>} />
        <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr]">
          <Reveal className="space-y-5 text-lg leading-relaxed text-muted">
            
            <p>  I am a Computer Science graduate from {profile.education.school}. 
            My work focuses on AI Engineering, Data Science, and Data Analytics, leveraging Python to develop machine learning models, build data-driven solutions, and transform complex datasets into meaningful insights.</p> 
            <p>   My technical background also extends to Full-Stack Development, building web applications using Python, Node.js, Laravel, and React. 
            I enjoy combining data, artificial intelligence, and software engineering to create practical, scalable solutions that address real-world problems. 
            </p>

    
            <ul className="space-y-3 pt-2">
              {highlights.map((h) => {
                const Icon = icons[h.icon]
                return (
                  <li key={h.text} className="flex items-start gap-3 text-base text-fg/90">
                    <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-line bg-accent/10 text-accent"><Icon size={16} /></span>
                    <span className="pt-1">{h.text}</span>
                  </li>
                )
              })}
            </ul>
          </Reveal>

          <div className="grid grid-cols-2 content-start gap-4">
            {stats.map((s, i) => (
              <Reveal key={s.label} delay={0.08 * i}>
                <SpotlightCard className="p-6">
                  <p className="text-3xl font-bold tracking-tight sm:text-4xl"><span className="text-gradient"><CountUp to={s.value} decimals={s.decimals} suffix={s.suffix} /></span></p>
                  <p className="mt-2 text-sm text-muted">{s.label}</p>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
