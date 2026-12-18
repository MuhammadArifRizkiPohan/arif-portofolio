/**
 * Central configuration for every external link.
 * Replace the placeholder values below. Nothing here is invented:
 *  - `null` project/certificate URLs make the matching button disappear.
 *  - Placeholder values (containing USERNAME / YOUR_EMAIL) are flagged by `isPlaceholder`.
 */
export const links = {
  github: 'https://github.com/USERNAME',
  linkedin: 'https://www.linkedin.com/in/muhammadarifrizkipohan-/',
  email: 'arifpohan127@gmail.com',
  cv: '/Muhammad_Arif_Rizki_Pohan_CV.pdf', // put the PDF in /public with this exact name
}

/** Optional: set to a service endpoint (e.g. Formspree) to send real messages. null = demo mode. */
export const contactEndpoint = null

/** Per-project URLs. Set to a string to show the button, or leave null to hide it. */
export const projectLinks = {
  'customer-segmentation': { github: null, demo:null , details: null },
  'visem-tracking': { github: null, demo: 'https://huggingface.co/spaces/riffhannl/sperm-motility-demo', details: null },
  'bspji-portal': { github: null, demo: 'https://web-magang.bspjipalembang-kemenperin.com/', details: null },
  'pg3-monitoring': { github: null, demo: null, details: null },
}

/** Optional verification URL for each certificate (null hides the link). */
export const certificateLinks = {
  'associate-data-scientist': null,
  'fundamental-data-science': null,
  'intermediate-data-science': null,
  'ml-learning-path': null,
}

export const isPlaceholder = (v) => !v || /USERNAME|YOUR_EMAIL/.test(v)
export const mailto = () => `mailto:${links.email}`
