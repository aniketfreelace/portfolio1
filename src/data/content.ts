import {
  Code2,
  Compass,
  Database,
  Globe,
  Handshake,
  Layers,
  LifeBuoy,
  Milestone,
  MonitorSmartphone,
  PenTool,
  Puzzle,
  Rocket,
  Server,
  Smartphone,
  Target,
  Boxes,
  ClipboardList,
} from 'lucide-react'
import type { Service, TechGroup } from '../types'

export const navLinks = [
  { label: 'Home', id: 'home' },
  { label: 'About', id: 'about' },
  { label: 'Services', id: 'services' },
  { label: 'Projects', id: 'projects' },
  { label: 'Process', id: 'process' },
  { label: 'Contact', id: 'contact' },
] as const

/** Shown as small indicators in the hero. */
export const heroStack = ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Flutter']

export const aboutHighlights = [
  'Software development',
  'Full-stack application development',
  'Mobile application development',
  'Backend engineering',
  'Database design',
  'Product development',
]

export const services: Service[] = [
  {
    id: 'web',
    icon: Globe,
    title: 'Website Development',
    description:
      'Fast, responsive websites and web apps that present your business clearly and turn visitors into enquiries.',
    capabilities: ['Business websites', 'Landing pages', 'Portfolio websites', 'Admin dashboards'],
  },
  {
    id: 'mobile',
    icon: Smartphone,
    title: 'Mobile App Development',
    description:
      'Mobile applications for your customers, members or staff, built once and shipped to Android and iOS.',
    capabilities: ['Android applications', 'iOS applications', 'Cross-platform applications', 'Business mobile apps'],
  },
  {
    id: 'custom',
    icon: Boxes,
    title: 'Custom Software Development',
    description:
      'Management systems shaped around how your business actually operates, not the other way around.',
    capabilities: [
      'Business management systems',
      'Education management software',
      'Gym management software',
      'Internal business tools',
    ],
  },
  {
    id: 'saas',
    icon: Rocket,
    title: 'SaaS & Product Development',
    description:
      'From a validated idea to a working product: scoped tightly, built to launch, and ready to grow.',
    capabilities: ['MVP development', 'SaaS platforms', 'Subscription-based applications', 'Startup product development'],
  },
  {
    id: 'backend',
    icon: Server,
    title: 'Backend & API Development',
    description:
      'Reliable server-side systems, well-designed databases and secure APIs that your apps can depend on.',
    capabilities: ['REST APIs', 'Database architecture', 'Authentication systems', 'Third-party integrations'],
  },
]

export const process = [
  {
    step: '01',
    icon: Compass,
    title: 'Discovery',
    description: 'Understand the business, requirements and problem.',
  },
  {
    step: '02',
    icon: ClipboardList,
    title: 'Planning',
    description: 'Define features, technology, architecture and development scope.',
  },
  {
    step: '03',
    icon: PenTool,
    title: 'Design',
    description: 'Create intuitive UI/UX and application workflows.',
  },
  {
    step: '04',
    icon: Code2,
    title: 'Development',
    description: 'Build frontend, backend, APIs and integrations.',
  },
  {
    step: '05',
    icon: LifeBuoy,
    title: 'Launch & Support',
    description: 'Deploy, test and improve the final product.',
  },
]

/**
 * Technology stack — only list what you actually work with.
 * Add, remove or regroup freely; the section renders whatever is here.
 */
export const techStack: TechGroup[] = [
  { label: 'Frontend', items: ['React', 'TypeScript', 'JavaScript', 'Flutter'] },
  { label: 'Backend', items: ['Node.js', 'Express.js', 'Python', 'REST APIs'] },
  { label: 'Database', items: ['PostgreSQL', 'Prisma ORM', 'SQL'] },
  { label: 'Tools', items: ['Git', 'GitHub', 'Docker'] },
]

export const reasons = [
  {
    icon: Handshake,
    title: 'Direct communication',
    description: 'You talk to the person writing the code. No account managers, no relayed messages.',
  },
  {
    icon: Puzzle,
    title: 'Custom-built solutions',
    description: 'Software designed around your workflow instead of forcing your team into a template.',
  },
  {
    icon: Target,
    title: 'Focus on practical problems',
    description: 'Every feature has to earn its place by solving a real problem for your business.',
  },
  {
    icon: Layers,
    title: 'Clean, maintainable code',
    description: 'Readable, well-structured code that is easy to extend, hand over or scale later.',
  },
  {
    icon: MonitorSmartphone,
    title: 'Responsive applications',
    description: 'Interfaces that work properly on phones, tablets and desktops.',
  },
  {
    icon: Database,
    title: 'End-to-end development',
    description: 'Design, frontend, backend, database and deployment handled in one place.',
  },
  {
    icon: Milestone,
    title: 'Clear milestones',
    description: 'Work is broken into defined milestones, so you always know what is done and what is next.',
  },
]

export const projectTypes = [
  'Website Development',
  'Mobile App Development',
  'Custom Business Software',
  'SaaS / Startup MVP',
  'Backend / API Development',
  'Other',
]

export const budgets = [
  'Below ₹25,000',
  '₹25,000–₹50,000',
  '₹50,000–₹1,00,000',
  '₹1,00,000–₹3,00,000',
  '₹3,00,000+',
  'Not sure yet',
]

export const timelines = ['As soon as possible', 'Within 1 month', '1–3 months', '3–6 months', 'Flexible / not sure']
