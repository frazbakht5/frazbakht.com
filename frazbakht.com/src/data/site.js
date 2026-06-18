// ─────────────────────────────────────────────────────────────
//  SITE CONTENT  — edit everything about you here in one place.
//  (Placeholder copy is realistic but should be reviewed/replaced.)
// ─────────────────────────────────────────────────────────────
import {
  SiReact, SiNodedotjs, SiMongodb, SiExpress, SiJavascript, SiTypescript,
  SiRedux, SiTailwindcss, SiNextdotjs, SiGraphql, SiPostgresql, SiRedis,
  SiDocker, SiGit, SiJest, SiSocketdotio, SiStripe,
  SiPrisma, SiVite, SiFigma, SiVercel,
} from 'react-icons/si'
import { FaAws } from 'react-icons/fa'

export const site = {
  name: 'Fraz Bakht',
  firstName: 'Fraz',
  role: 'MERN Stack Developer',
  // Short, outcome-focused tagline (sells results, not just tech)
  headline: 'I build fast, scalable web apps that turn ideas into revenue.',
  subheadline:
    'Senior MERN stack developer with 8+ years of experience shipping production web applications end to end — from clean React UIs to robust Node.js APIs and MongoDB at scale.',
  yearsExperience: 8,
  location: 'Remote · Worldwide',
  availability: 'Available for new projects',

  // Update these with your real profile + contact links
  email: 'your.email@example.com',
  links: {
    fiverr: 'https://www.fiverr.com/your_username',
    upwork: 'https://www.upwork.com/freelancers/~yourid',
    github: 'https://github.com/your_username',
    linkedin: 'https://www.linkedin.com/in/your_username',
  },

  stats: [
    { value: 8, suffix: '+', label: 'Years experience' },
    { value: 90, suffix: '+', label: 'Projects delivered' },
    { value: 60, suffix: '+', label: 'Happy clients' },
    { value: 100, suffix: '%', label: 'Job success score' },
  ],
}

// What you offer — used in the About section
export const services = [
  {
    title: 'Full-Stack Web Apps',
    desc: 'End-to-end MERN applications — React front-ends wired to secure Node/Express APIs and MongoDB, deployed and monitored.',
    icon: 'stack',
  },
  {
    title: 'REST & Realtime APIs',
    desc: 'Well-documented REST and WebSocket APIs with auth, rate limiting, payments and third-party integrations built in.',
    icon: 'api',
  },
  {
    title: 'UI Engineering',
    desc: 'Pixel-accurate, accessible, responsive interfaces with smooth motion — from design files to production components.',
    icon: 'ui',
  },
  {
    title: 'Performance & Scaling',
    desc: 'Audits and refactors that cut load times, tighten queries, add caching, and prepare apps for real traffic.',
    icon: 'speed',
  },
]

// Skills grouped by category (icon comes from react-icons/si)
export const skillGroups = [
  {
    group: 'Frontend',
    skills: [
      { name: 'React', Icon: SiReact, color: '#61DAFB' },
      { name: 'Next.js', Icon: SiNextdotjs, color: '#ffffff' },
      { name: 'TypeScript', Icon: SiTypescript, color: '#3178C6' },
      { name: 'Redux', Icon: SiRedux, color: '#764ABC' },
      { name: 'Tailwind', Icon: SiTailwindcss, color: '#38BDF8' },
      { name: 'Vite', Icon: SiVite, color: '#B73BFE' },
    ],
  },
  {
    group: 'Backend',
    skills: [
      { name: 'Node.js', Icon: SiNodedotjs, color: '#5FA04E' },
      { name: 'Express', Icon: SiExpress, color: '#ffffff' },
      { name: 'GraphQL', Icon: SiGraphql, color: '#E10098' },
      { name: 'Socket.IO', Icon: SiSocketdotio, color: '#ffffff' },
      { name: 'Prisma', Icon: SiPrisma, color: '#2D3748' },
      { name: 'Stripe', Icon: SiStripe, color: '#635BFF' },
    ],
  },
  {
    group: 'Data & DevOps',
    skills: [
      { name: 'MongoDB', Icon: SiMongodb, color: '#47A248' },
      { name: 'PostgreSQL', Icon: SiPostgresql, color: '#4169E1' },
      { name: 'Redis', Icon: SiRedis, color: '#FF4438' },
      { name: 'Docker', Icon: SiDocker, color: '#2496ED' },
      { name: 'AWS', Icon: FaAws, color: '#FF9900' },
      { name: 'Vercel', Icon: SiVercel, color: '#ffffff' },
    ],
  },
  {
    group: 'Tooling',
    skills: [
      { name: 'JavaScript', Icon: SiJavascript, color: '#F7DF1E' },
      { name: 'Git', Icon: SiGit, color: '#F05032' },
      { name: 'Jest', Icon: SiJest, color: '#C21325' },
      { name: 'Figma', Icon: SiFigma, color: '#F24E1E' },
    ],
  },
]

// Compact list used for the hero marquee
export const heroStack = [
  'React', 'Node.js', 'Express', 'MongoDB', 'TypeScript', 'Next.js',
  'Redux', 'GraphQL', 'Tailwind', 'Docker', 'AWS', 'Socket.IO', 'Stripe', 'Redis',
]
