import { ArrowUpRight } from 'lucide-react'
import { ContactForm } from '../components/ContactForm'
import { linkProps, visibleChannels } from '../components/SocialLinks'
import { Reveal } from '../components/ui'

export function Contact() {
  const channels = visibleChannels(18)
  return (
    <section id="contact" className="relative overflow-hidden border-t border-line py-24 md:py-36">
      <div
        className="pointer-events-none absolute -top-40 left-1/2 -z-10 h-[420px] w-[820px] -translate-x-1/2 rounded-full bg-accent opacity-[0.06] blur-[120px]"
        aria-hidden
      />
      <div className="container-x grid gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <Reveal>
            <p className="eyebrow mb-5 flex items-center gap-3">
              <span className="text-accent-ink">07</span>
              <span className="h-px w-8 bg-line-strong" />
              Contact
            </p>
            <h2 className="display text-[clamp(2.4rem,5vw,4rem)] text-balance">
              Have an Idea? <span className="text-muted">Let's Build It.</span>
            </h2>
            <p className="mt-6 text-[17px] leading-relaxed text-muted text-pretty">
              Tell me what you're planning. Whether it's a website, mobile application, business management system, or a
              completely new product, let's discuss how to bring it to life.
            </p>
          </Reveal>

          {channels.length > 0 && (
            <Reveal delay={0.1} className="mt-10">
              <p className="eyebrow mb-4">Or reach out directly</p>
              <ul className="flex flex-col overflow-hidden rounded-2xl border border-line">
                {channels.map((c) => (
                  <li key={c.key} className="border-t border-line first:border-t-0">
                    {c.href ? (
                      <a
                        href={c.href}
                        {...linkProps(c.href)}
                        className="group flex items-center gap-4 px-5 py-4 transition-colors hover:bg-bg-2"
                      >
                        <span className="text-muted transition-colors group-hover:text-accent-ink">{c.icon}</span>
                        <span className="flex-1">
                          <span className="block text-[15px] font-medium">{c.label}</span>
                          <span className="block text-[13px] text-muted">{c.value}</span>
                        </span>
                        <ArrowUpRight
                          size={16}
                          className="text-subtle transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-fg"
                        />
                      </a>
                    ) : (
                      // Dev-only hint: this channel isn't configured yet (hidden in production builds).
                      <div className="flex items-center gap-4 border border-dashed border-line-strong/0 px-5 py-4 opacity-60">
                        <span className="text-subtle">{c.icon}</span>
                        <span className="flex-1">
                          <span className="block text-[15px] font-medium">{c.label}</span>
                          <span className="block font-mono text-[12px] text-subtle">
                            dev: set {c.configKey} in src/data/site.ts
                          </span>
                        </span>
                      </div>
                    )}
                  </li>
                ))}
              </ul>
            </Reveal>
          )}

          <Reveal delay={0.15} className="mt-10">
            <p className="eyebrow mb-4">What happens next</p>
            <ol className="flex flex-col gap-3 text-[15px] text-muted">
              {[
                'I review your requirements and goals.',
                'We talk through scope, timeline and approach.',
                'You receive a clear proposal with milestones.',
              ].map((t, i) => (
                <li key={t} className="flex gap-3">
                  <span className="font-mono text-[12px] leading-6 text-accent-ink">0{i + 1}</span>
                  {t}
                </li>
              ))}
            </ol>
          </Reveal>
        </div>

        <Reveal delay={0.05} className="lg:col-span-7">
          <ContactForm />
        </Reveal>
      </div>
    </section>
  )
}
