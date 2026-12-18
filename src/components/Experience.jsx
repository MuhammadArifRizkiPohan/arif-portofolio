import { Award, BadgeCheck, Briefcase, ExternalLink, GraduationCap, MapPin } from 'lucide-react'
import { certificateLinks } from '../config/links'
import { certifications, experience, profile } from '../data/content'
import { Reveal, SectionHeading, SpotlightCard } from './ui'

export function Experience() {
  return (
    <section id="experience" aria-labelledby="exp-title" className="section">
      <div className="container-x">
        <SectionHeading eyebrow="04 — Experience" title={<span id="exp-title">Where I've worked &amp; learned.</span>} />
        <ol className="relative ml-3 border-l border-line sm:ml-4">
          {experience.map((e, i) => (
            <li key={e.role} className="relative pb-12 pl-8 last:pb-0 sm:pl-12">
              <span aria-hidden="true" className={`absolute -left-[9px] top-1.5 grid h-[18px] w-[18px] place-items-center rounded-full bg-bg ring-2 ${e.current ? 'ring-emerald-400' : 'ring-accent'}`}>
                <span className={`h-2 w-2 rounded-full ${e.current ? 'bg-emerald-400 shadow-[0_0_12px_rgb(52_211_153)]' : 'bg-accent shadow-[0_0_12px_rgb(var(--accent))]'}`} />
              </span>
              <Reveal delay={0.05 * i}>
                <SpotlightCard className="p-6 transition-transform duration-300 hover:-translate-y-1 hover:border-accent/40 sm:p-7">
                  <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-1">
                    <div>
                      <h3 className="text-xl font-semibold tracking-tight">{e.role}</h3>
                      <p className="mt-1 flex items-center gap-2 text-accent"><Briefcase size={14} /> {e.org}</p>
                    </div>
                    {e.period && (
                      <span className={`chip font-mono ${e.current ? '!border-emerald-400/30 !bg-emerald-400/10 !text-emerald-600 dark:!text-emerald-400' : ''}`}>
                        {e.period}
                      </span>
                    )}
                  </div>
                  {e.description && <p className="mt-4 leading-relaxed text-muted">{e.description}</p>}
                  {e.points && (
                    <ul className="mt-4 space-y-2.5 text-muted">
                      {e.points.map((pt) => (
                        <li key={pt} className="flex items-start gap-2.5 leading-relaxed">
                          <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                  <div className="mt-5 flex flex-wrap gap-1.5">{e.tags.map((t) => <span key={t} className="chip">{t}</span>)}</div>
                </SpotlightCard>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

export function Education() {
  const ed = profile.education
  return (
    <section id="education" aria-labelledby="edu-title" className="section !pt-0">
      <div className="container-x">
        <SectionHeading eyebrow="05 — Education & Certifications" title={<span id="edu-title">Foundations &amp; credentials.</span>} />
        <Reveal>
          <SpotlightCard className="mb-8 p-6 sm:p-8">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
              <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-accent2 to-accent text-white shadow-lg shadow-accent/30"><GraduationCap size={26} /></span>
              <div className="flex-1">
                <h3 className="text-xl font-semibold">{ed.degree}</h3>
                <p className="mt-1 text-muted">{ed.school} · Graduated {ed.graduated}</p>
              </div>
              <div className="rounded-xl border border-line bg-bg/40 px-5 py-3 text-center">
                <p className="text-2xl font-bold text-gradient">{ed.gpa}</p>
                <p className="text-xs text-muted">/ 4.00</p>
              </div>
            </div>
          </SpotlightCard>
        </Reveal>

        <ul className="grid gap-4 sm:grid-cols-2">
          {certifications.map((c, i) => {
            const url = certificateLinks[c.id]
            return (
              <li key={c.id}>
                <Reveal delay={0.06 * i} className="h-full">
                  <SpotlightCard className="h-full p-6 transition-transform duration-300 hover:-translate-y-1 hover:border-accent/40">
                    <div className="flex items-start gap-4">
                      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-accent/10 text-accent ring-1 ring-accent/20"><Award size={20} /></span>
                      <div className="min-w-0 flex-1">
                        <h3 className="font-semibold leading-snug">{c.title}</h3>
                        <p className="mt-1 flex items-center gap-1.5 text-sm text-muted"><BadgeCheck size={14} className="text-emerald-400" /> {c.issuer}</p>
                        {url && (
                          <a href={url} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:underline">
                            Verify certificate <ExternalLink size={13} />
                          </a>
                        )}
                      </div>
                    </div>
                  </SpotlightCard>
                </Reveal>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

export { MapPin }
