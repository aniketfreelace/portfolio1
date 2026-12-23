import { ArrowUp } from 'lucide-react'
import { Link } from 'react-router-dom'
import { navLinks, services } from '../data/content'
import { site } from '../data/site'
import { SocialIconRow } from './SocialLinks'
import { LogoMark } from './ui'

export function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="border-t border-line">
      <div className="container-x grid grid-cols-2 gap-x-6 gap-y-12 py-16 md:grid-cols-12">
        <div className="col-span-2 md:col-span-5">
          <Link to="/#home" className="flex items-center gap-2.5">
            <LogoMark initials={site.initials} />
            <span className="text-[15px] font-semibold tracking-[-0.02em]">{site.name}</span>
          </Link>
          <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-muted">{site.description}</p>
          <div className="mt-6">
            <SocialIconRow />
          </div>
        </div>

        <nav aria-label="Footer" className="md:col-span-3">
          <p className="eyebrow mb-4">Navigate</p>
          <ul className="flex flex-col gap-2.5 text-[14px]">
            {navLinks.map((l) => (
              <li key={l.id}>
                <Link to={`/#${l.id}`} className="text-muted transition-colors hover:text-fg">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="md:col-span-4">
          <p className="eyebrow mb-4">Services</p>
          <ul className="flex flex-col gap-2.5 text-[14px]">
            {services.map((s) => (
              <li key={s.id}>
                <Link to="/#services" className="text-muted transition-colors hover:text-fg">
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="container-x flex flex-col-reverse items-start justify-between gap-4 py-6 text-[13px] text-subtle sm:flex-row sm:items-center">
          <p>
            © {year} {site.name}. All rights reserved.
          </p>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="group inline-flex items-center gap-2 text-muted transition-colors hover:text-fg"
          >
            Back to top
            <span className="grid size-8 place-items-center rounded-full border border-line transition-colors group-hover:border-line-strong">
              <ArrowUp size={14} />
            </span>
          </button>
        </div>
      </div>
    </footer>
  )
}
