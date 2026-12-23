import { ArrowLeft, ArrowRight } from 'lucide-react'
import { ButtonLink } from '../components/ui'
import { usePageMeta } from '../hooks/usePageMeta'

export default function NotFound() {
  usePageMeta('Page not found')
  return (
    <section className="relative flex min-h-[100dvh] items-center overflow-hidden pt-[68px]">
      <div
        className="dot-grid pointer-events-none absolute inset-0 -z-10"
        style={{ maskImage: 'radial-gradient(ellipse 50% 50% at 50% 50%, #000 20%, transparent 70%)' }}
        aria-hidden
      />
      <div className="container-x text-center">
        <p className="font-mono text-[13px] text-accent-ink">Error 404</p>
        <h1 className="display mt-5 text-[clamp(5rem,18vw,13rem)] leading-none text-fg/90">
          4<span className="text-muted">0</span>4
        </h1>
        <p className="mx-auto mt-6 max-w-md text-[17px] leading-relaxed text-muted">
          This page doesn't exist, or it has moved. Let's get you back to something useful.
        </p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <ButtonLink to="/" size="lg">
            <ArrowLeft size={16} /> Back to home
          </ButtonLink>
          <ButtonLink to="/#projects" variant="secondary" size="lg">
            View projects <ArrowRight size={16} />
          </ButtonLink>
        </div>
      </div>
    </section>
  )
}
