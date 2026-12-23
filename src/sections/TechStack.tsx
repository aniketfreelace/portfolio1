import { motion } from 'motion/react'
import { SectionHeader } from '../components/ui'
import { techStack } from '../data/content'

export function TechStack() {
  return (
    <section id="stack" className="border-t border-line py-24 md:py-36">
      <div className="container-x">
        <SectionHeader
          index="05"
          label="Technology"
          align="split"
          title="A focused, modern stack."
          intro="Proven tools I use to build fast interfaces, dependable backends and cross-platform mobile apps."
        />

        <div className="mt-16 grid gap-px overflow-hidden rounded-2xl border border-line bg-line grid-cols-2 lg:grid-cols-4">
          {techStack.map((g, gi) => (
            <div key={g.label} className="bg-bg p-5 sm:p-7 md:p-8">
              <div className="flex items-center justify-between">
                <p className="eyebrow text-[11px] sm:text-[12px]">{g.label}</p>
                <span className="font-mono text-[12px] text-subtle">{String(g.items.length).padStart(2, '0')}</span>
              </div>
              <ul className="mt-6 flex flex-col gap-1 sm:mt-10">
                {g.items.map((t, i) => (
                  <motion.li
                    key={t}
                    initial={{ opacity: 0, x: -8 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.45, delay: gi * 0.08 + i * 0.05 }}
                    className="group flex items-center gap-3 py-1.5 text-[clamp(1.05rem,2vw,1.6rem)] font-medium tracking-[-0.025em]"
                  >
                    <span className="size-1.5 rounded-full bg-line-strong transition-colors group-hover:bg-accent" />
                    {t}
                  </motion.li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
