/**
 * Central configuration for every external link.
 * Replace the placeholder values below. Nothing here is invented:
 *  - `null` project/certificate URLs make the matching button disappear.
 *  - Placeholder values (containing USERNAME / YOUR_EMAIL) are flagged by `isPlaceholder`.
 */
export const links = {
  github: 'https://github.com/MuhammadArifRizkiPohan',
  linkedin: 'https://www.linkedin.com/in/muhammadarifrizkipohan-/',
  email: 'arifpohan127@gmail.com',
  cv: '/Muhammad_Arif_Rizki_Pohan_CV.pdf', // put the PDF in /public with this exact name
}

/**
 * Contact form delivery via FormSubmit (https://formsubmit.co) — free, no account needed.
 * Messages are emailed to `links.email`.
 * FIRST USE: the first submission sends an "Activate Form" email to that inbox — click it once,
 * after that every message is delivered. Set to null to switch the form back to demo mode.
 */
export const contactEndpoint = isPlaceholderEmail(links.email) ? null : `https://formsubmit.co/ajax/${links.email}`

function isPlaceholderEmail(v) { return !v || /YOUR_EMAIL/.test(v) }

/** Per-project URLs. Set to a string to show the button, or leave null to hide it. */
export const projectLinks = {
  'keuangan-pribadi': {
    github: 'https://github.com/MuhammadArifRizkiPohan/keuangan-pribadi',
    demo: 'https://keuangan-pribadi-eight.vercel.app',
    details: null,
  },
  'customer-segmentation': { github: null, demo:'https://customer-segmentation-rfm-a2gkxx67vtiubuuyy8kkzj.streamlit.app/', details: null },
  'visem-tracking': { github: null, demo: 'https://huggingface.co/spaces/riffhannl/sperm-motility-demo', details: null },
  'bspji-portal': { github: null, demo: 'https://web-magang.bspjipalembang-kemenperin.com/', details: null },
  'pg3-operational-portal': { github: null, demo: null, details: null },
}

/** Optional verification URL for each certificate (null hides the link). */
export const certificateLinks = {
  'associate-data-scientist': null,
  'fresh graduate academy-data-science': null,
  'dicoding-indonesia': null,
  'ml-learning-path': null,
}

export const isPlaceholder = (v) => !v || /USERNAME|YOUR_EMAIL/.test(v)
export const mailto = () => `mailto:${links.email}`
/** Opens Gmail's web compose window (works even when no desktop mail app is installed). */
export const gmailCompose = (subject = '', body = '') =>
  `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(links.email)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
