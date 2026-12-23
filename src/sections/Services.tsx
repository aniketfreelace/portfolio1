import { motion } from 'motion/react'
import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { SectionHeader } from '../components/ui'
import { projectTypes, services } from '../data/content'

/** Maps a service to the matching option in the inquiry form. */
const inquiryType: Record<string, string> = {
  web: projectTypes[0],
  mobile: projectTypes[1],
  custom: projectTypes[2],
  saas: projectTypes[3],
  backend: projectTypes[4],
}

export function Services() {
  return (
    <section id="services" className="border-t border-line bg-bg-2/40 py-24 md:py-36">
      <div className="container-x">
        <SectionHeader
          index="02"
          label="Services"
          align="split"
          title="Software built around how your business works."
          intro="From a single landing page to a complete management platform with mobile apps, I take on projects end to end: planning, design, development and launch."
        />

        <div className="mt-16 grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-2 lg:grid-cols-6">
          {services.map((s, i) => {
            const Icon = s.icon
            const span = i < 3 ? 'lg:col-span-2' : 'lg:col-span-3'
            const lastOdd = i === services.length - 1 ? 'md:col-span-2 lg:col-span-3' : ''
            return (
              <motion.article
                key={s.id}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, margin: '0px 0px -10% 0px' }}
                transition={{ duration: 0.6, delay: (i % 3) * 0.08 }}
                className={`group relative flex flex-col bg-bg p-7 transition-colors duration-300 hover:bg-bg-2 md:p-8 ${span} ${lastOdd}`}
              >
                <div className="flex items-start justify-between">
                  <span className="grid size-11 place-items-center rounded-xl border border-line-strong bg-bg-2 text-accent-ink transition-colors group-hover:border-accent-ink/40">
                    <Icon size={20} strokeWidth={1.75} />
                  </span>
                  <span className="font-mono text-[12px] text-subtle">0{i + 1}</span>
                </div>
                <h3 className="mt-7 text-[21px] font-semibold tracking-[-0.02em]">{s.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-muted">{s.description}</p>
                <ul className="mt-6 flex flex-col gap-2.5 text-[14px]">
                  {s.capabilities.map((c) => (
                    <li key={c} className="flex items-center gap-3 text-fg/85">
                      <span className="h-px w-3 bg-accent-ink" />
                      {c}
                    </li>
                  ))}
                </ul>
                <Link
                  to={`/?type=${encodeURIComponent(inquiryType[s.id] ?? '')}#contact`}
                  className="mt-8 inline-flex items-center gap-2 self-start pt-2 text-[14px] font-medium text-fg"
                >
                  <span className="border-b border-line-strong pb-0.5 transition-colors group-hover:border-accent-ink">
                    Discuss Your Project
                  </span>
                  <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
                </Link>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
