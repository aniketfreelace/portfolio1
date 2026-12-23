import { motion } from 'motion/react'
import { ArrowRight } from 'lucide-react'
import { Reveal, SectionHeader } from '../components/ui'
import { aboutHighlights } from '../data/content'
import { projects } from '../data/projects'
import { Link } from 'react-router-dom'

export function About() {
  return (
    <section id="about" className="py-24 md:py-36">
      <div className="container-x">
        <SectionHeader index="01" label="About" title="Developer by Profession. Builder by Passion." />

        <div className="mt-14 grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <p className="text-[19px] leading-[1.65] text-fg/90 text-pretty">
              I'm a software developer passionate about building practical digital products. I enjoy taking ideas from
              concept to implementation, designing intuitive user experiences, developing scalable backend systems, and
              turning complex requirements into useful software.
            </p>

            <div className="mt-10 rounded-2xl border border-line bg-bg-2 p-6">
              <p className="eyebrow mb-4">Recently built</p>
              <ul className="flex flex-col">
                {projects.map((p) => (
                  <li key={p.slug} className="border-t border-line first:border-t-0">
                    <Link
                      to={`/projects/${p.slug}`}
                      className="group flex items-center justify-between gap-4 py-3.5"
                    >
                      <span>
                        <span className="block text-[15px] font-medium">{p.name}</span>
                        <span className="block text-[13px] text-muted">{p.category}</span>
                      </span>
                      <ArrowRight
                        size={16}
                        className="shrink-0 text-subtle transition-all group-hover:translate-x-0.5 group-hover:text-accent-ink"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <div className="lg:col-span-6 lg:col-start-7">
            <p className="eyebrow mb-5">What I focus on</p>
            <ul className="grid overflow-hidden rounded-2xl border border-line sm:grid-cols-2">
              {aboutHighlights.map((h, i) => (
                <motion.li
                  key={h}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '0px 0px -10% 0px' }}
                  transition={{ duration: 0.5, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
                  className="flex items-baseline gap-4 border-line px-6 py-5 transition-colors sm:block sm:p-6 hover:bg-bg-2 [&:not(:last-child)]:border-b sm:[&:nth-child(odd)]:border-r sm:[&:nth-last-child(2):nth-child(odd)]:border-b-0"
                >
                  <span className="font-mono text-[12px] text-accent-ink">0{i + 1}</span>
                  <p className="text-[17px] font-medium tracking-[-0.015em] sm:mt-6 sm:text-[18px]">{h}</p>
                </motion.li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
