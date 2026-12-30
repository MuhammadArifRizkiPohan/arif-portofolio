import {
  Code2, Braces, Server, Database, BrainCircuit, BarChart3, Wrench, Globe, FileCode2, Palette, Wind, Atom,
  Network, Layers, Cpu, Eye, MessageSquareText, Boxes, Sheet, PieChart, LineChart, GitBranch, Github, Terminal,
  Cloud, LayoutDashboard, Table2, Sparkles, Flame, Plug,
} from 'lucide-react'

export const profile = {
  name: 'Muhammad Arif Rizki Pohan',
  initials: 'ARP',
  title: 'Full Stack Developer | AI Engineer | Data Enthusiast',
  roles: ['Full Stack Developer', 'AI Engineer', 'Data Enthusiast'],
  location: 'Bandar Lampung, Indonesia',
  intro:
    'I am a Computer Science graduate passionate about building modern web applications, developing intelligent AI-powered solutions, and transforming data into meaningful insights. I enjoy exploring new technologies and solving real-world problems through software engineering, machine learning, and data analytics.',
  education: { degree: 'Bachelor of Computer Science (S1 Ilmu Komputer)', school: 'Universitas Lampung', gpa: 3.59 },
}

export const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
]

export const highlights = [
  {
    icon: 'BrainCircuit',
    title: 'AI & Machine Learning',
    text: 'ML models, Computer Vision (YOLOv11), and LLM apps with Python & Gemini.',
  },
  {
    icon: 'BarChart3',
    title: 'Operational Analytics',
    text: 'Command Center Analyst at Great Giant Foods monitoring 4,000 ha estate operations.',
  },
  {
    icon: 'Layers',
    title: 'Full-Stack Engineering',
    text: 'Web apps and internal portals with Next.js, React, Laravel, and PostgreSQL.',
  },
  {
    icon: 'LineChart',
    title: 'Data Visualization & BI',
    text: 'Interactive dashboards and insights with Pandas, Power BI, Recharts, and Streamlit.',
  },
]

// Only verifiable figures taken from the profile information.
export const stats = [
  { value: 3.59, decimals: 2, suffix: '', label: 'GPA (out of 4.00)' },
  { value: 5, suffix: '', label: 'Featured projects' },
  { value: 4, suffix: '', label: 'Certifications' },
  { value: 4, suffix: '', label: 'Roles & programs' },
]

export const skillCategories = ['All', 'Languages', 'Frontend', 'Backend','AI & ML', 'Data Analytics', 'Tools']

export const skills = [
  { name: 'Python', cat: 'Languages', icon: Code2, note: 'AI, ML, data processing & backend' },
  { name: 'JavaScript', cat: 'Languages', icon: Braces },
  { name: 'PHP', cat: 'Languages', icon: FileCode2 },
  { name: 'SQL', cat: 'Languages', icon: Database },
  { name: 'React.js', cat: 'Frontend', icon: Atom },
  { name: 'Node.js', cat: 'Backend', icon: Server },
  { name: 'Laravel', cat: 'Backend', icon: Flame },
  { name: 'REST API', cat: 'Backend', icon: Plug },
  { name: 'Machine Learning', cat: 'AI & ML', icon: BrainCircuit },
  { name: 'Computer Vision', cat: 'AI & ML', icon: Eye },
  { name: 'Large Language Models', cat: 'AI & ML', icon: MessageSquareText },
  { name: 'Microsoft Excel', cat: 'Data Analytics', icon: Sheet },
  { name: 'Power BI', cat: 'Data Analytics', icon: PieChart },
  { name: 'Data Visualization', cat: 'Data Analytics', icon: LineChart },
  { name: 'Git', cat: 'Tools', icon: GitBranch },
  { name: 'GitHub', cat: 'Tools', icon: Github },
]

export const projectCategories = ['All Projects', 'Web Development', 'Artificial Intelligence', 'Data Science']

export const projects = [
  {
    id: 'keuangan-pribadi',
    title: 'Keuangan Pribadi — AI Personal Finance App',
    description:
      'A full-stack, mobile-first personal finance web application for tracking income, expenses, carry-over balances, and saving goals with multi-user cookie authentication and interactive Recharts analytics. Integrated with Google Gemini via Vercel AI SDK for natural-language quick transaction entry ("Catat Cepat") and automated AI financial evaluations.',
    tech: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'PostgreSQL', 'Prisma', 'Vercel AI SDK', 'Google Gemini', 'Recharts', 'Zod'],
    categories: ['Web Development', 'Artificial Intelligence'],
    art: 'finance',
  },
  {
    id: 'customer-segmentation',
    title: 'Customer Segmentation for Personalized Retail Marketing',
    description:
      'A machine learning project focused on customer segmentation using RFM analysis and clustering techniques to identify customer purchasing behavior and support personalized marketing strategies.',
    tech: ['Python', 'Pandas', 'Machine Learning', 'Clustering', 'Streamlit'],
    categories: ['Data Science', 'Artificial Intelligence'],
    art: 'clusters',
  },
  {
    id: 'visem-tracking',
    title: 'VISEM - Sperm Motility Tracking System',
    description:
      'A computer vision research project comparing ByteTrack and BoT-SORT algorithms for tracking sperm motility, analyzing movement patterns, and evaluating tracking performance using YOLOv11.',
    tech: ['Python', 'YOLOv11', 'Computer Vision', 'ByteTrack', 'BoT-SORT', 'Google Colab'],
    categories: ['Artificial Intelligence'],
    art: 'tracking',
  },
  {
    id: 'bspji-portal',
    title: 'BSPJI Service Portal',
    description:
      'A full-stack web application developed to modernize an institutional service portal. Rebuilt the website using Laravel and Filament, including backend functionality, an administrative dashboard, and MySQL database integration.',
    tech: ['Laravel', 'PHP', 'Filament', 'MySQL', 'HTML', 'CSS', 'JavaScript'],
    categories: ['Web Development'],
    art: 'portal',
  },
  {
    id: 'pg3-operational-portal',
    title: 'Portal Operasional PG-3 — Estate & Irrigation Monitoring',
    status: 'In Development',
    description:
      'An internal modular web portal currently in development for Great Giant Foods (GGF) Plantation Estate 3 (PG-3) covering 4,000 hectares. The active Irrigation Monitoring module provides executive KPI summaries, P1–P5 irrigation progress & block-level drill-downs, engine & fuel (solar) monitoring with anomaly alerts, water reservoir tracking, and Excel/Google Sheets data synchronization.',
    tech: ['Laravel 12', 'Inertia.js', 'React', 'Tailwind CSS', 'PostgreSQL', 'Recharts', 'PhpSpreadsheet'],
    categories: ['Web Development', 'Data Science'],
    art: 'commandcenter',
  },
]

export const experience = [
  {
    role: 'Command Center Analyst (CCA)',
    org: 'Great Giant Foods (GGF) · Central Lampung',
    period: 'December 2026 – Present',
    current: true,
    points: [
      'Monitor, collect, analyze, and validate operational data exported from SAP into Excel to support PG-3 estate operations monitoring.',
      'Identify data discrepancies, anomalies, and operational performance trends to support data accuracy and management decision-making.',
      'Develop Portal Operasional PG-3, an internal analytics dashboard that processes SAP-exported Excel data using Laravel, React, JavaScript, and PostgreSQL, providing centralized data management and interactive visualizations.'
    ],
    tags: ['Data Analytics', 'Command Center', 'Web Dashboard', 'Operational Monitoring'],
  },
  {
    role: 'Teaching Assistant – Data Structures',
    org: 'Universitas Lampung · Bandar Lampung',
    period: 'January 2026 – June 2026',
    points: [
      'Mentored undergraduate students in understanding and implementing core data structures in Python, including arrays, linked lists, stacks, queues, trees, and graphs.',
      'Guided students in applying searching and sorting algorithms while strengthening their foundational programming logic.',
      'Assisted students in troubleshooting code errors through systematic debugging during laboratory sessions.',
      'Evaluated practical assignments and coding projects, providing constructive feedback to improve student comprehension.',
    ],
    tags: ['Python', 'Data Structures', 'Algorithms', 'Mentoring'],
  },
  {
    role: 'Machine Learning Cohort',
    org: 'Asah by Dicoding x Accenture · Remote',
    period: 'June 2025 – January 2026',
    points: [
      'Completed an intensive 6-month Machine Learning competency program featuring structured coursework and real-world case study projects.',
      'Developed a Customer Segmentation for Personalized Retail Marketing project applying Recency, Frequency, Monetary (RFM) analysis and clustering algorithms to identify distinct customer profiles.',
      'Contributed to end-to-end Machine Learning model development, cluster evaluation, and actionable business interpretation of customer segments.',
      'Built an interactive Streamlit dashboard prototype to effectively visualize and present customer segmentation insights.',
    ],
    tags: ['Python', 'Machine Learning', 'RFM Analysis', 'Clustering', 'Streamlit'],
  },
  {
    role: 'Full Stack Developer Intern',
    org: 'Balai Standardisasi dan Pelayanan Jasa Industri (BSPJI) Palembang',
    period: 'June 2025 – August 2025',
    points: [
      'Developed full-stack web applications using the Laravel framework to streamline institutional operations and internal information management.',
      'Built an administrative dashboard utilizing Filament to simplify data administration and user activity tracking.',
      'Engineered end-to-end backend and frontend features aligned with system workflows and organizational requirements.',
      'Designed and managed MySQL database integrations to ensure reliable data storage, retrieval, and integrity.',
      'Conducted comprehensive testing, debugging, and system maintenance to guarantee optimal application performance.',
    ],
    tags: ['Laravel', 'PHP', 'Filament', 'MySQL', 'Full Stack'],
  },
]

export const certifications = [
  { id: 'associate-data-scientist', title: 'Associate Data Scientist', issuer: 'BNSP / LSP BPPTIK' },
  { id: 'fresh graduate academy-data-science', title: 'Fresh Graduate Acedemy Data Science', issuer: 'Digitalent Scolarhsip Komdigi' },
  { id: 'dicoding-indonesia', title: 'AI, Machine Learning, Deep Learning', issuer: 'Dicoding Indonesia' },
  { id: 'ml-learning-path', title: 'Asah Machine Learning Learning Cohort', issuer: 'Dicoding x Accenture' },
]

export { Sparkles }

