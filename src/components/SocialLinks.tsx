import { Mail } from 'lucide-react'
import type { ReactNode } from 'react'
import { mailtoUrl, site, whatsappUrl } from '../data/site'
import { GithubIcon, InstagramIcon, LinkedinIcon, WhatsappIcon } from './BrandIcons'

export interface ContactChannel {
  key: string
  label: string
  value: string
  href: string
  icon: ReactNode
  /** Field name in src/data/site.ts — shown as a hint when unconfigured in dev. */
  configKey: string
}

export function getChannels(size = 18): ContactChannel[] {
  return [
    { key: 'whatsapp', label: 'WhatsApp', value: site.phone || 'Chat on WhatsApp', href: whatsappUrl, icon: <WhatsappIcon size={size} />, configKey: 'whatsapp' },
    { key: 'email', label: 'Email', value: site.email, href: mailtoUrl, icon: <Mail size={size} />, configKey: 'email' },
    { key: 'linkedin', label: 'LinkedIn', value: 'Connect professionally', href: site.socials.linkedin, icon: <LinkedinIcon size={size} />, configKey: 'socials.linkedin' },
    { key: 'github', label: 'GitHub', value: 'Browse my code', href: site.socials.github, icon: <GithubIcon size={size} />, configKey: 'socials.github' },
    { key: 'instagram', label: 'Instagram', value: 'Follow along', href: site.socials.instagram, icon: <InstagramIcon size={size} />, configKey: 'socials.instagram' },
  ]
}

/** Configured channels in production; in dev, unconfigured ones too (as hints). */
export function visibleChannels(size?: number) {
  return getChannels(size).filter((c) => c.href || import.meta.env.DEV)
}

export function linkProps(href: string) {
  return href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {}
}

/** Compact icon row used in the footer. */
export function SocialIconRow() {
  const channels = getChannels(17).filter((c) => c.href)
  if (!channels.length) return null
  return (
    <div className="flex gap-2">
      {channels.map((c) => (
        <a
          key={c.key}
          href={c.href}
          {...linkProps(c.href)}
          aria-label={c.label}
          className="grid size-10 place-items-center rounded-full border border-line text-muted transition-colors hover:border-line-strong hover:text-fg"
        >
          {c.icon}
        </a>
      ))}
    </div>
  )
}
