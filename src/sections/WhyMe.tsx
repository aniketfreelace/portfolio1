import { motion } from 'motion/react'
import { ArrowRight } from 'lucide-react'
import { ButtonLink, Reveal } from '../components/ui'
import { reasons } from '../data/content'

export function WhyMe() {
  return (
    <section id="why" className="border-t border-line bg-bg-2/40 py-24 md:py-36">
      <div className="container-x grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <Reveal>
              <p className="eyebrow mb-5 flex items-center gap-3">
                <span className="text-accent-ink">06</span>
                <span className="h-px w-8 bg-line-strong" />
                Why work with me
              </p>
              <h2 className="display text-[clamp(2.1rem,4.6vw,3.6rem)] text-balance">
                One developer. Full ownership.
              </h2>
              <p className="mt-6 max-w-md text-[17px] leading-relaxed text-muted">
                Working with an independent developer means fewer handoffs and a direct line to the person building your
                product, from the first conversation to launch.
              </p>
              <ButtonLink to="/#contact" size="lg" className="mt-9">
                Start a conversation <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
              </ButtonLink>
            </Reveal>
          </div>
        </div>

        <ul className="lg:col-span-7">
          {reasons.map((r, i) => {
            const Icon = r.icon
            return (
              <motion.li
                key={r.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '0px 0px -10% 0px' }}
                transition={{ duration: 0.5, delay: 0.04 * i }}
                className="group grid grid-cols-[44px_1fr] gap-5 border-t border-line py-7 first:border-t-0 first:pt-0 sm:grid-cols-[44px_220px_1fr] sm:gap-6"
              >
                <span className="grid size-11 place-items-center rounded-xl border border-line-strong bg-bg text-muted transition-colors group-hover:text-accent-ink">
                  <Icon size={19} strokeWidth={1.75} />
                </span>
                <h3 className="self-center text-[18px] font-semibold tracking-[-0.015em]">{r.title}</h3>
                <p className="col-start-2 text-[15px] leading-relaxed text-muted sm:col-start-3 sm:self-center">
                  {r.description}
                </p>
              </motion.li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
