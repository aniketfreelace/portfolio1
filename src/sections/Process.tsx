import { motion } from 'motion/react'
import { SectionHeader } from '../components/ui'
import { process } from '../data/content'

const ease = [0.22, 1, 0.36, 1] as const

export function Process() {
  return (
    <section id="process" className="border-t border-line bg-bg-2/40 py-24 md:py-36">
      <div className="container-x">
        <SectionHeader
          index="04"
          label="Process"
          align="split"
          title="From Idea to Reality."
          intro="A clear, milestone-based process, so you always know what's happening, what's next, and what you're getting."
        />

        <ol className="relative mt-16 grid gap-0 lg:mt-20 lg:grid-cols-5 lg:gap-6">
          {/* desktop connector */}
          <motion.span
            aria-hidden
            className="absolute left-0 right-0 top-[22px] hidden h-px origin-left bg-gradient-to-r from-accent-ink via-accent-ink/40 to-line-strong lg:block"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, margin: '0px 0px -20% 0px' }}
            transition={{ duration: 1.4, ease }}
          />
          {/* mobile connector */}
          <span aria-hidden className="absolute bottom-6 left-[22px] top-6 w-px bg-line-strong lg:hidden" />

          {process.map((s, i) => {
            const Icon = s.icon
            return (
              <motion.li
                key={s.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '0px 0px -15% 0px' }}
                transition={{ duration: 0.6, delay: 0.15 + i * 0.12, ease }}
                className="relative flex gap-6 pb-10 last:pb-0 lg:flex-col lg:gap-0 lg:pb-0"
              >
                <span className="relative z-10 grid size-11 shrink-0 place-items-center rounded-full border border-line-strong bg-bg text-accent-ink">
                  <Icon size={18} strokeWidth={1.8} />
                </span>
                <div className="lg:mt-8">
                  <span className="font-mono text-[12px] text-subtle">{s.step}</span>
                  <h3 className="mt-2 text-[20px] font-semibold tracking-[-0.02em]">{s.title}</h3>
                  <p className="mt-2.5 text-[15px] leading-relaxed text-muted">{s.description}</p>
                </div>
              </motion.li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
