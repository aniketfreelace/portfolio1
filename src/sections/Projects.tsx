import { ArrowRight, ArrowUpRight, Check } from 'lucide-react'
import { Link } from 'react-router-dom'
import { ProjectComposition } from '../components/ProjectComposition'
import { ButtonLink, Reveal, SectionHeader, Tag } from '../components/ui'
import { projects } from '../data/projects'
import type { Project } from '../types'

export function Projects() {
  return (
    <section id="projects" className="border-t border-line py-24 md:py-36">
      <div className="container-x">
        <SectionHeader
          index="03"
          label="Featured projects"
          align="split"
          title="Products I've designed and built."
          intro="Complete platforms with web dashboards, mobile applications and the backend systems that connect them."
        />

        <div className="mt-16 flex flex-col gap-8 md:mt-20 md:gap-10">
          {projects.map((p, i) => (
            <ProjectCard key={p.slug} project={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}

function ProjectCard({ project: p, index }: { project: Project; index: number }) {
  const flip = index % 2 === 1
  return (
    <Reveal>
      <article className="overflow-hidden rounded-[22px] border border-line bg-bg-2">
        <div className="grid lg:grid-cols-12">
          {/* visual */}
          <Link
            to={`/projects/${p.slug}`}
            tabIndex={-1}
            aria-hidden
            className={`group relative flex items-center overflow-hidden border-line bg-bg p-6 sm:p-10 lg:col-span-7 ${
              flip ? 'lg:order-2 lg:border-l' : 'lg:border-r'
            } border-b lg:border-b-0`}
          >
            <div
              className="dot-grid pointer-events-none absolute inset-0 opacity-70"
              style={{ maskImage: 'radial-gradient(ellipse at center, #000 20%, transparent 75%)' }}
              aria-hidden
            />
            <div className="relative w-full">
              <ProjectComposition project={p} phoneSide={flip ? 'left' : 'right'} />
            </div>
            <span className="absolute right-5 top-5 grid size-10 place-items-center rounded-full border border-line-strong bg-bg-2/80 text-fg opacity-0 backdrop-blur transition-all duration-300 group-hover:opacity-100">
              <ArrowUpRight size={17} />
            </span>
          </Link>

          {/* info */}
          <div className="flex flex-col p-7 sm:p-10 lg:col-span-5">
            <div className="flex items-center justify-between">
              <p className="eyebrow">{p.category}</p>
              <span className="font-mono text-[12px] text-subtle">
                0{index + 1} / 0{projects.length}
              </span>
            </div>
            <h3 className="display mt-5 text-[clamp(2rem,3.4vw,2.75rem)]">{p.name}</h3>
            <p className="mt-4 text-[16px] leading-relaxed text-muted">{p.summary}</p>

            <ul className="mt-7 grid gap-x-5 gap-y-2.5 text-[14px] sm:grid-cols-2">
              {p.features.slice(0, 6).map((f) => (
                <li key={f.title} className="flex items-start gap-2.5 text-fg/85">
                  <Check size={15} strokeWidth={2.4} className="mt-[3px] shrink-0 text-accent-ink" />
                  {f.title}
                </li>
              ))}
            </ul>

            {p.tech.length > 0 && (
              <div className="mt-7 flex flex-wrap gap-2">
                {p.tech.map((t) => (
                  <Tag key={t}>{t}</Tag>
                ))}
              </div>
            )}
            {p.tech.length === 0 && (
              <div className="mt-7 flex flex-wrap gap-2">
                {p.platforms.map((t) => (
                  <Tag key={t}>{t}</Tag>
                ))}
              </div>
            )}

            <div className="mt-auto flex flex-wrap gap-3 pt-9">
              <ButtonLink to={`/projects/${p.slug}`} variant={p.liveUrl ? 'secondary' : 'primary'}>
                View Details <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" />
              </ButtonLink>
              {p.liveUrl && (
                <ButtonLink to={p.liveUrl}>
                  Live Demo <ArrowUpRight size={15} />
                </ButtonLink>
              )}
            </div>
          </div>
        </div>
      </article>
    </Reveal>
  )
}
