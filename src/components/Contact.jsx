import { useState } from 'react'
import { AlertCircle, CheckCircle2, Github, Linkedin, Loader2, Mail, MapPin, Send } from 'lucide-react'
import { contactEndpoint, isPlaceholder, links, mailto } from '../config/links'
import { profile } from '../data/content'
import { Reveal, SectionHeading, SpotlightCard } from './ui'

const empty = { name: '', email: '', subject: '', message: '' }
const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

function validate(v) {
  const e = {}
  if (v.name.trim().length < 2) e.name = 'Please enter your name (at least 2 characters).'
  if (!v.email.trim()) e.email = 'Email is required.'
  else if (!emailRe.test(v.email.trim())) e.email = 'Please enter a valid email address.'
  if (v.subject.trim().length < 3) e.subject = 'Please add a subject (at least 3 characters).'
  if (v.message.trim().length < 10) e.message = 'Your message should be at least 10 characters.'
  return e
}

function Field({ id, label, error, children }) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-medium">{label}</label>
      {children}
      {error && <p id={`${id}-error`} role="alert" className="mt-1.5 flex items-center gap-1.5 text-sm text-red-400"><AlertCircle size={14} /> {error}</p>}
    </div>
  )
}

export default function Contact() {
  const [values, setValues] = useState(empty)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | demo | sent | failed
  const demo = !contactEndpoint

  const set = (k) => (e) => {
    setValues((v) => ({ ...v, [k]: e.target.value }))
    if (errors[k]) setErrors((x) => ({ ...x, [k]: undefined }))
    if (status !== 'idle' && status !== 'sending') setStatus('idle')
  }

  const submit = async (e) => {
    e.preventDefault()
    const errs = validate(values)
    setErrors(errs)
    if (Object.keys(errs).length) {
      document.getElementById(Object.keys(errs)[0])?.focus()
      return
    }
    if (demo) { setStatus('demo'); return } // nothing is sent in demo mode
    setStatus('sending')
    try {
      const res = await fetch(contactEndpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(values) })
      if (!res.ok) throw new Error('bad response')
      setStatus('sent'); setValues(empty)
    } catch { setStatus('failed') }
  }

  const inputProps = (k) => ({ id: k, name: k, value: values[k], onChange: set(k), 'aria-invalid': !!errors[k], 'aria-describedby': errors[k] ? `${k}-error` : undefined, className: `input ${errors[k] ? '!border-red-400/70' : ''}` })

  const channels = [
    { icon: Mail, label: 'Email', value: links.email, href: mailto() },
    { icon: Linkedin, label: 'LinkedIn', value: 'LinkedIn profile', href: links.linkedin, external: true },
    { icon: Github, label: 'GitHub', value: 'GitHub profile', href: links.github, external: true },
    { icon: MapPin, label: 'Location', value: profile.location },
  ]

  return (
    <section id="contact" aria-labelledby="contact-title" className="section">
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 mx-auto h-80 max-w-4xl rounded-full bg-accent/15 blur-[140px]" />
      <div className="container-x">
        <SectionHeading eyebrow="06 — Contact" title={<span id="contact-title">Let&apos;s Build Something <span className="text-gradient">Great Together.</span></span>} subtitle="Have an opportunity, project or idea in mind? I'd love to hear about it." />
        <div className="grid gap-8 lg:grid-cols-[1fr_1.3fr]">
          <ul className="space-y-4">
            {channels.map((c, i) => {
              const inner = (
                <>
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-accent/10 text-accent ring-1 ring-accent/20"><c.icon size={20} /></span>
                  <span className="min-w-0"><span className="block text-xs uppercase tracking-widest text-muted">{c.label}</span><span className="block truncate font-medium">{c.value}</span></span>
                </>
              )
              return (
                <li key={c.label}>
                  <Reveal delay={0.06 * i}>
                    <SpotlightCard className="transition-transform duration-300 hover:-translate-y-0.5 hover:border-accent/40">
                      {c.href ? (
                        <a href={c.href} {...(c.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})} className="flex items-center gap-4 p-5">{inner}</a>
                      ) : <div className="flex items-center gap-4 p-5">{inner}</div>}
                    </SpotlightCard>
                  </Reveal>
                </li>
              )
            })}
            {(isPlaceholder(links.email) || isPlaceholder(links.github)) && (
              <li className="text-xs text-muted">Placeholder profile links are set in <code className="font-mono text-accent">src/config/links.js</code>.</li>
            )}
          </ul>

          <Reveal>
            <form onSubmit={submit} noValidate className="card space-y-5 p-6 sm:p-8" aria-label="Contact form">
              {demo && (
                <p className="flex items-start gap-2 rounded-xl border border-amber-400/30 bg-amber-400/10 p-3 text-sm text-amber-700 dark:text-amber-300">
                  <AlertCircle size={16} className="mt-0.5 shrink-0" />
                  <span><strong>Demo mode:</strong> no email service is connected, so this form validates your input but does not send messages. Please use the email link instead.</span>
                </p>
              )}
              <div className="grid gap-5 sm:grid-cols-2">
                <Field id="name" label="Name" error={errors.name}><input type="text" autoComplete="name" placeholder="Jane Doe" {...inputProps('name')} /></Field>
                <Field id="email" label="Email" error={errors.email}><input type="email" autoComplete="email" placeholder="jane@company.com" {...inputProps('email')} /></Field>
              </div>
              <Field id="subject" label="Subject" error={errors.subject}><input type="text" placeholder="Project inquiry" {...inputProps('subject')} /></Field>
              <Field id="message" label="Message" error={errors.message}><textarea rows={5} placeholder="Tell me about your project…" {...inputProps('message')} /></Field>

              <button type="submit" disabled={status === 'sending'} className="btn-primary w-full sm:w-auto">
                {status === 'sending' ? <><Loader2 size={16} className="animate-spin" /> Sending…</> : <><Send size={16} /> {demo ? 'Validate message (demo)' : 'Send message'}</>}
              </button>

              <div aria-live="polite">
                {status === 'demo' && (
                  <p className="flex items-start gap-2 text-sm text-amber-700 dark:text-amber-300"><CheckCircle2 size={16} className="mt-0.5 shrink-0" /> Your message is valid, but nothing was sent — this form is in demo mode.{' '}
                    {!isPlaceholder(links.email) && <a className="underline" href={`${mailto()}?subject=${encodeURIComponent(values.subject)}&body=${encodeURIComponent(values.message)}`}>Open it in your email app</a>}</p>
                )}
                {status === 'sent' && <p className="flex items-center gap-2 text-sm text-emerald-400"><CheckCircle2 size={16} /> Thanks! Your message has been sent.</p>}
                {status === 'failed' && <p role="alert" className="flex items-center gap-2 text-sm text-red-400"><AlertCircle size={16} /> Something went wrong. Please try again or email me directly.</p>}
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

