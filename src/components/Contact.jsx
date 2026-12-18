import { useState } from 'react'
import { AlertCircle, Check, CheckCircle2, Copy, Github, Linkedin, Loader2, Mail, MapPin, Send } from 'lucide-react'
import { contactEndpoint, gmailCompose, isPlaceholder, links, mailto } from '../config/links'
import { profile } from '../data/content'
import { Reveal, SectionHeading, SpotlightCard } from './ui'

const empty = { name: '', email: '', subject: '', message: '', _honey: '' }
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
  const [status, setStatus] = useState('idle') // idle | sending | demo | sent | activation | failed
  const [serverMsg, setServerMsg] = useState('')
  const [copied, setCopied] = useState(false)
  const demo = !contactEndpoint

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(links.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch { /* clipboard blocked: user can still select the text */ }
  }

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
    if (values._honey) { setStatus('sent'); setValues(empty); return } // spam bot filled the hidden field
    setStatus('sending')
    try {
      const res = await fetch(contactEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          subject: values.subject.trim(),
          message: values.message.trim(),
          _subject: `[Portfolio] ${values.subject.trim()}`,
          _replyto: values.email.trim(),
          _template: 'table',
          _captcha: 'false',
        }),
      })
      const data = await res.json().catch(() => ({}))
      const ok = res.ok && (data.success === true || data.success === 'true')
      if (ok) { setStatus('sent'); setValues(empty); return }
      setServerMsg(data.message || '')
      setStatus(/activat/i.test(data.message || '') ? 'activation' : 'failed')
    } catch { setServerMsg(''); setStatus('failed') }
  }

  const draftBody = `Hi Arif,\n\n${values.message}\n\n— ${values.name} (${values.email})`

  const inputProps = (k) => ({ id: k, name: k, value: values[k], onChange: set(k), 'aria-invalid': !!errors[k], 'aria-describedby': errors[k] ? `${k}-error` : undefined, className: `input ${errors[k] ? '!border-red-400/70' : ''}` })

  const channels = [
    { icon: Mail, label: 'Email', value: links.email, href: gmailCompose(), external: true, copy: true },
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
                      <div className="flex items-center">
                        {c.href ? (
                          <a href={c.href} {...(c.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})} className="flex min-w-0 flex-1 items-center gap-4 p-5" aria-label={c.copy ? `Email ${c.value} via Gmail` : undefined}>{inner}</a>
                        ) : <div className="flex min-w-0 flex-1 items-center gap-4 p-5">{inner}</div>}
                        {c.copy && (
                          <button type="button" onClick={copyEmail} aria-label="Copy email address" title="Copy email address" className="mr-4 grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-line text-muted transition hover:border-accent/60 hover:text-fg">
                            {copied ? <Check size={15} className="text-emerald-400" /> : <Copy size={15} />}
                          </button>
                        )}
                      </div>
                      {c.copy && <span aria-live="polite" className="sr-only">{copied ? 'Email address copied' : ''}</span>}
                    </SpotlightCard>
                  </Reveal>
                </li>
              )
            })}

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
              {/* Honeypot: hidden from people, bots tend to fill it */}
              <input type="text" name="_honey" value={values._honey} onChange={set('_honey')} tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

              <button type="submit" disabled={status === 'sending'} className="btn-primary w-full sm:w-auto">
                {status === 'sending' ? <><Loader2 size={16} className="animate-spin" /> Sending…</> : <><Send size={16} /> {demo ? 'Validate message (demo)' : 'Send message'}</>}
              </button>

              <div aria-live="polite">
                {status === 'demo' && (
                  <p className="flex items-start gap-2 text-sm text-amber-700 dark:text-amber-300"><CheckCircle2 size={16} className="mt-0.5 shrink-0" /> Your message is valid, but nothing was sent — this form is in demo mode.{' '}
                    {!isPlaceholder(links.email) && <a className="underline" href={`${mailto()}?subject=${encodeURIComponent(values.subject)}&body=${encodeURIComponent(values.message)}`}>Open it in your email app</a>}</p>
                )}
                {status === 'sent' && <p className="flex items-center gap-2 text-sm text-emerald-600 dark:text-emerald-400"><CheckCircle2 size={16} /> Thanks! Your message has been sent. I&apos;ll get back to you soon.</p>}
                {(status === 'failed' || status === 'activation') && (
                  <div role="alert" className="space-y-3 text-sm">
                    <p className="flex items-start gap-2 text-red-500 dark:text-red-400">
                      <AlertCircle size={16} className="mt-0.5 shrink-0" />
                      <span>
                        {status === 'activation'
                          ? 'The message could not be delivered yet because the form is still being activated.'
                          : `Your message could not be sent${serverMsg ? ` (${serverMsg})` : ''}.`}{' '}
                        You can send it directly instead — your text is kept:
                      </span>
                    </p>
                    <div className="flex flex-wrap gap-2">
                      <a href={gmailCompose(values.subject, draftBody)} target="_blank" rel="noopener noreferrer" className="btn-ghost !px-4 !py-2"><Mail size={15} /> Open in Gmail</a>
                      <a href={`${mailto()}?subject=${encodeURIComponent(values.subject)}&body=${encodeURIComponent(draftBody)}`} className="btn-ghost !px-4 !py-2"><Send size={15} /> Email app</a>
                    </div>
                  </div>
                )}
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

