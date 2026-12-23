import { motion, type HTMLMotionProps } from 'motion/react'
import type { ComponentProps, ReactNode } from 'react'
import { Link } from 'react-router-dom'

/* ── Button ─────────────────────────────────────────────── */

type Variant = 'primary' | 'secondary' | 'ghost'
type Size = 'md' | 'lg'

const variants: Record<Variant, string> = {
  primary:
    'bg-accent text-accent-fg hover:bg-[#c6ff52] shadow-[0_0_0_1px_rgb(182_242_58/0.4),0_8px_24px_-8px_rgb(182_242_58/0.45)]',
  secondary: 'border border-line-strong text-fg hover:border-fg/40 hover:bg-fg/[0.04]',
  ghost: 'text-fg hover:bg-fg/[0.06]',
}
const sizes: Record<Size, string> = {
  md: 'h-10 px-4 text-sm',
  lg: 'h-12 px-6 text-[15px]',
}

export function buttonClass(variant: Variant = 'primary', size: Size = 'md', extra = '') {
  return `group inline-flex items-center justify-center gap-2 rounded-full font-medium tracking-[-0.01em] transition-all duration-200 disabled:pointer-events-none disabled:opacity-60 ${variants[variant]} ${sizes[size]} ${extra}`
}

type ButtonLinkProps = {
  to: string
  variant?: Variant
  size?: Size
  className?: string
  children: ReactNode
} & Omit<ComponentProps<'a'>, 'href'>

/** Internal routes use React Router; http(s)/mailto/tel links open natively. */
export function ButtonLink({ to, variant, size, className = '', children, ...rest }: ButtonLinkProps) {
  const cls = buttonClass(variant, size, className)
  if (/^(https?:|mailto:|tel:)/.test(to)) {
    const external = to.startsWith('http')
    return (
      <a href={to} className={cls} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})} {...rest}>
        {children}
      </a>
    )
  }
  return (
    <Link to={to} className={cls} {...rest}>
      {children}
    </Link>
  )
}

/* ── Reveal: subtle fade-up on enter ────────────────────── */

export function Reveal({
  children,
  delay = 0,
  y = 18,
  className,
  ...rest
}: { children: ReactNode; delay?: number; y?: number } & HTMLMotionProps<'div'>) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -12% 0px' }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  )
}

/* ── Section header ─────────────────────────────────────── */

export function SectionHeader({
  index,
  label,
  title,
  intro,
  align = 'left',
}: {
  index: string
  label: string
  title: ReactNode
  intro?: ReactNode
  align?: 'left' | 'split'
}) {
  return (
    <div
      className={
        align === 'split'
          ? 'grid gap-6 md:grid-cols-12 md:items-end'
          : 'max-w-3xl'
      }
    >
      <Reveal className={align === 'split' ? 'md:col-span-7' : ''}>
        <p className="eyebrow mb-5 flex items-center gap-3">
          <span className="text-accent-ink">{index}</span>
          <span className="h-px w-8 bg-line-strong" />
          {label}
        </p>
        <h2 className="display text-[clamp(2.1rem,4.6vw,3.6rem)] text-balance">{title}</h2>
      </Reveal>
      {intro && (
        <Reveal delay={0.08} className={align === 'split' ? 'md:col-span-5 md:pb-2' : 'mt-5'}>
          <p className="text-[17px] leading-relaxed text-muted text-pretty">{intro}</p>
        </Reveal>
      )}
    </div>
  )
}

/* ── Logo ───────────────────────────────────────────────── */

export function LogoMark({ initials, className = '' }: { initials: string; className?: string }) {
  return (
    <span
      className={`grid size-8 place-items-center rounded-[9px] bg-accent font-mono text-[12px] font-semibold tracking-tight text-accent-fg ${className}`}
      aria-hidden
    >
      {initials}
    </span>
  )
}

/* ── Tag / chip ─────────────────────────────────────────── */

export function Tag({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={`inline-flex items-center rounded-md border border-line bg-bg-2 px-2.5 py-1 font-mono text-[12px] text-muted ${className}`}
    >
      {children}
    </span>
  )
}

/* ── Availability pill ──────────────────────────────────── */

export function AvailabilityPill({ label = 'Available for freelance projects' }: { label?: string }) {
  return (
    <span className="inline-flex items-center gap-2.5 rounded-full border border-line-strong bg-bg-2/70 py-1.5 pl-3 pr-3.5 text-[13px] text-fg backdrop-blur">
      <span className="relative flex size-2">
        <span className="pulse-ring absolute inset-0 rounded-full bg-accent" />
        <span className="relative size-2 rounded-full bg-accent" />
      </span>
      {label}
    </span>
  )
}
