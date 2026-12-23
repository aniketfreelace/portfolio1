import type { LucideIcon } from 'lucide-react'

export type SocialKey = 'linkedin' | 'github' | 'instagram'

export interface SiteConfig {
  /** Your name — shown in the nav, footer and page titles. */
  name: string
  /** Short monogram used in the logo mark. */
  initials: string
  role: string
  /** One-line description used in the footer and meta tags. */
  description: string
  /** Toggles the "Available for freelance projects" indicator. */
  available: boolean
  /** Public email address. Leave '' until you add a real one. */
  email: string
  /** WhatsApp number in international format, digits only (e.g. 919876543210). '' hides WhatsApp. */
  whatsapp: string
  /** Pre-filled WhatsApp message. */
  whatsappMessage: string
  /** Display phone number. '' hides it. */
  phone: string
  socials: Record<SocialKey, string>
}

export interface Service {
  id: string
  icon: LucideIcon
  title: string
  description: string
  capabilities: string[]
}

/** Preview component keys — coded UI mockups used until real screenshots are added. */
export type PreviewKey =
  | 'gym-dashboard'
  | 'gym-app'
  | 'class-dashboard'
  | 'class-app'
  | 'roadmal-editor'
  | 'roadmal-app'

export interface ProjectMedia {
  /** Desktop screenshot (path in /public or imported asset). Falls back to the coded preview. */
  desktop?: string
  /** Mobile screenshot. Falls back to the coded preview. */
  mobile?: string
}

export interface ProjectFeature {
  title: string
  description: string
}

export interface Project {
  slug: string
  name: string
  category: string
  /** One-sentence summary shown on cards. */
  summary: string
  description: string
  objective: string
  problems: string[]
  features: ProjectFeature[]
  /** Leave empty if you don't want a stack listed. */
  tech: string[]
  /** Platforms / deliverables that make up the product. */
  platforms: string[]
  approach: { title: string; description: string }[]
  /** Only rendered when set. Never put placeholder URLs here. */
  liveUrl?: string
  repoUrl?: string
  preview: { desktop: PreviewKey; mobile: PreviewKey }
  media?: ProjectMedia
}

export interface TechGroup {
  label: string
  items: string[]
}
