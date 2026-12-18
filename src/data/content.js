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
  { icon: 'GraduationCap', text: 'Computer Science graduate, Universitas Lampung' },
  { icon: 'BarChart3', text: 'Command Center Analyst at Great Giant Foods (GGF) — operational data analytics & dashboards' },
  { icon: 'Layers', text: 'Full-stack web applications with Laravel, PHP and MySQL' },
  { icon: 'Eye', text: 'Machine Learning and Computer Vision projects in Python' },
  { icon: 'Sparkles', text: 'Data analytics and visualization with Pandas, Power BI and Streamlit' },
]

// Only verifiable figures taken from the profile information.
export const stats = [
  { value: 3.59, decimals: 2, suffix: '', label: 'GPA (out of 4.00)' },
  { value: 4, suffix: '', label: 'Featured projects' },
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

export const projectCategories = ['All Projects', 'Web Development', 'Artificial Intelligence', 'Data Science', 'Mobile Development']

export const projects = [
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
    id: 'pg3-monitoring',
    title: 'PG3 Monitoring Application',
    description:
      'A monitoring application concept for agricultural and plantation operational activities, focusing on data visualization, monitoring, and operational reporting.',
    tech: ['React Native', 'Expo', 'JavaScript'],
    categories: ['Mobile Development'],
    art: 'mobile',
  },
]

export const experience = [
  {
    role: 'Command Center Analyst (CCA)',
    org: 'Great Giant Foods (GGF) · Central Lampung',
    period: 'December 2026 – Present',
    current: true,
    points: [
      'Monitor, collect, analyze, and validate operational data across PG3 estate operations covering 4,000 hectares through Command Center dashboards.',
      'Identify data discrepancies, anomalies, and operational performance trends to support data accuracy, monitoring, and management decision-making.',
      'Develop an interactive internal web dashboard for PG3 to improve operational data visualization, accessibility, and monitoring efficiency.',
    ],
    tags: ['Data Analytics', 'Command Center', 'Web Dashboard', 'Operational Monitoring'],
  },
  {
    role: 'Data Structure Teaching Assistant',
    org: 'Universitas Lampung',
    period: 'January 2026 – June 2026',
    description:
      'Assisted students in understanding fundamental data structures and algorithms using Python, including arrays, linked lists, stacks, queues, trees, graphs, searching, and sorting.',
    tags: ['Python', 'Algorithms', 'Teaching'],
  },
  {
    role: 'Full Stack Developer Intern',
    org: 'BSPJI Palembang',
    period: 'June 2025 – August 2025',
    description:
      'Developed and rebuilt an institutional service portal using Laravel and Filament. Worked on frontend development, backend functionality, database integration, administrative dashboards, testing, and maintenance.',
    tags: ['Laravel', 'Filament', 'MySQL'],
  },
  {
    role: 'Machine Learning Project',
    org: 'Asah by Dicoding & Accenture',
    period: null,
    description:
      'Participated in a machine learning learning program and collaborated on a customer segmentation project using RFM analysis and clustering.',
    tags: ['Machine Learning', 'RFM', 'Clustering'],
  },
]

export const certifications = [
  { id: 'associate-data-scientist', title: 'Associate Data Scientist', issuer: 'BNSP / LSP BPPTIK' },
  { id: 'fundamental-data-science', title: 'Fundamental Data Science', issuer: 'Dicoding' },
  { id: 'intermediate-data-science', title: 'Intermediate Data Science', issuer: 'Dicoding' },
  { id: 'ml-learning-path', title: 'Machine Learning Learning Path', issuer: 'Dicoding' },
]

export { Sparkles }

