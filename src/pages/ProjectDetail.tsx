import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { BrowserFrame, PhoneFrame } from '../components/mockups/Frames'
import { previews, projectUrls } from '../components/mockups/Previews'
import { ButtonLink, Reveal, Tag } from '../components/ui'
import { getProject, projects } from '../data/projects'
import { GithubIcon } from '../components/BrandIcons'
import { usePageMeta } from '../hooks/usePageMeta'
import NotFound from './NotFound'
import { motion } from 'motion/react'

const ease = [0.22, 1, 0.36, 1] as const

export default function ProjectDetail() {
  const { slug = '' } = useParams()
  const project = getProject(slug)
  usePageMeta(project ? project.name : 'Project not found', project?.summary)

  if (!project) return <NotFound />

  const idx = projects.indexOf(project)
  const next = projects[(idx + 1) % projects.length]
  const Desktop = previews[project.preview.desktop]
  const Mobile = previews[project.preview.mobile]

  return (
    <article>
      {/* header */}
      <header className="relative overflow-hidden pt-[120px] md:pt-[148px]">
        <div
          className="dot-grid pointer-events-none absolute inset-0 -z-10"
          style={{ maskImage: 'radial-gradient(ellipse 70% 60% at 50% 10%, #000 30%, transparent 75%)' }}
          aria-hidden
        />
        <div className="container-x">
          <Link
            to="/#projects"
            className="group inline-flex items-center gap-2 text-[14px] text-muted transition-colors hover:text-fg"
          >
            <ArrowLeft size={15} className="transition-transform group-hover:-translate-x-0.5" /> All projects
          </Link>

          <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-end">
            <motion.div
              className="lg:col-span-7"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease }}
            >
              <p className="eyebrow">{project.category}</p>
              <h1 className="display mt-5 text-[clamp(2.8rem,7vw,5.5rem)]">{project.name}</h1>
            </motion.div>
            <motion.div
              className="lg:col-span-5 lg:pb-3"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1, ease }}
            >
              <p className="text-[17px] leading-relaxed text-muted">{project.summary}</p>
              <div className="mt-7 flex flex-wrap gap-3">
                {project.liveUrl && (
                  <ButtonLink to={project.liveUrl} size="lg">
                    Live Demo <ArrowUpRight size={16} />
                  </ButtonLink>
                )}
                {project.repoUrl && (
                  <ButtonLink to={project.repoUrl} variant="secondary" size="lg">
                    <GithubIcon size={16} /> Source
                  </ButtonLink>
                )}
                <ButtonLink to="/#contact" variant={project.liveUrl ? 'secondary' : 'primary'} size="lg">
                  Build something similar <ArrowRight size={16} />
                </ButtonLink>
              </div>
            </motion.div>
          </div>

          {/* meta strip */}
          <dl className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-3">
            <div className="bg-bg p-5">
              <dt className="eyebrow">Category</dt>
              <dd className="mt-2 text-[15px]">{project.category}</dd>
            </div>
            <div className="bg-bg p-5">
              <dt className="eyebrow">Platforms</dt>
              <dd className="mt-2 text-[15px]">{project.platforms.join(' · ')}</dd>
            </div>
            <div className="bg-bg p-5">
              <dt className="eyebrow">Role</dt>
              <dd className="mt-2 text-[15px]">Design, development &amp; architecture</dd>
            </div>
          </dl>

          {/* hero visual */}
          <motion.div
            className="relative mt-14 rounded-[22px] border border-line bg-bg-2 p-5 sm:p-10 md:p-14"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.2, ease }}
          >
            <div className="grid items-end gap-6 md:grid-cols-[1fr_auto] md:gap-10">
              <BrowserFrame
                url={projectUrls[project.slug] ?? project.slug}
                image={project.media?.desktop}
                alt={`${project.name} desktop interface`}
              >
                <Desktop />
              </BrowserFrame>
              <div className="mx-auto w-[56%] max-w-[260px] md:w-[220px] lg:w-[250px]">
                <PhoneFrame image={project.media?.mobile} alt={`${project.name} mobile interface`}>
                  <Mobile />
                </PhoneFrame>
              </div>
            </div>
            {!project.media?.desktop && (
              <p className="mt-6 text-center font-mono text-[11px] uppercase tracking-[0.1em] text-subtle">
                Interface preview · sample data
              </p>
            )}
          </motion.div>
        </div>
      </header>

      {/* overview */}
      <section className="py-20 md:py-28">
        <div className="container-x grid gap-14 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <p className="eyebrow">Overview</p>
          </Reveal>
          <div className="lg:col-span-8">
            <Reveal>
              <p className="text-[clamp(1.3rem,2.2vw,1.7rem)] font-medium leading-[1.45] tracking-[-0.02em] text-balance">
                {project.description}
              </p>
            </Reveal>
            <div className="mt-14 grid gap-10 md:grid-cols-2">
              <Reveal>
                <h2 className="eyebrow mb-4 text-accent-ink">Objective</h2>
                <p className="text-[16px] leading-relaxed text-muted">{project.objective}</p>
              </Reveal>
              <Reveal delay={0.08}>
                <h2 className="eyebrow mb-4 text-accent-ink">Problems solved</h2>
                <ul className="flex flex-col gap-3">
                  {project.problems.map((p) => (
                    <li key={p} className="flex gap-3 text-[15px] leading-relaxed text-muted">
                      <span className="mt-[11px] h-px w-3 shrink-0 bg-accent-ink" />
                      {p}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* features */}
      <section className="border-t border-line bg-bg-2/40 py-20 md:py-28">
        <div className="container-x">
          <Reveal>
            <p className="eyebrow">Key features</p>
            <h2 className="display mt-4 max-w-2xl text-[clamp(2rem,4vw,3rem)]">What the platform does.</h2>
          </Reveal>
          <ul className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {project.features.map((f, i) => (
              <motion.li
                key={f.title}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: (i % 4) * 0.06 }}
                className="bg-bg p-6 transition-colors hover:bg-bg-2"
              >
                <span className="grid size-8 place-items-center rounded-lg bg-accent-soft text-accent-ink">
                  <Check size={15} strokeWidth={2.4} />
                </span>
                <h3 className="mt-5 text-[16px] font-semibold tracking-[-0.015em]">{f.title}</h3>
                <p className="mt-2 text-[14px] leading-relaxed text-muted">{f.description}</p>
              </motion.li>
            ))}
          </ul>
        </div>
      </section>

      {/* approach + tech */}
      <section className="border-t border-line py-20 md:py-28">
        <div className="container-x grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Reveal>
              <p className="eyebrow">Development approach</p>
              <h2 className="display mt-4 text-[clamp(1.9rem,3.4vw,2.6rem)]">How it was built.</h2>
            </Reveal>
            {project.tech.length > 0 && (
              <Reveal delay={0.1} className="mt-10">
                <p className="eyebrow mb-4">Technology</p>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <Tag key={t} className="text-[13px] text-fg/85">
                      {t}
                    </Tag>
                  ))}
                </div>
              </Reveal>
            )}
          </div>
          <ol className="lg:col-span-8">
            {project.approach.map((a, i) => (
              <motion.li
                key={a.title}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.05, ease }}
                className="grid gap-3 border-t border-line py-7 sm:grid-cols-[64px_200px_1fr] sm:gap-6"
              >
                <span className="font-mono text-[13px] text-accent-ink">0{i + 1}</span>
                <h3 className="text-[17px] font-semibold tracking-[-0.015em]">{a.title}</h3>
                <p className="text-[15px] leading-relaxed text-muted">{a.description}</p>
              </motion.li>
            ))}
          </ol>
        </div>
      </section>

      {/* next + cta */}
      <section className="border-t border-line">
        <div className="container-x grid gap-px py-0 md:grid-cols-2">
          <Link to={`/projects/${next.slug}`} className="group block py-14 md:border-r md:border-line md:pr-10">
            <p className="eyebrow">Next project</p>
            <p className="display mt-4 flex items-center gap-4 text-[clamp(1.8rem,3.5vw,2.8rem)]">
              {next.name}
              <ArrowRight className="text-subtle transition-all group-hover:translate-x-1.5 group-hover:text-accent-ink" />
            </p>
            <p className="mt-2 text-[15px] text-muted">{next.category}</p>
          </Link>
          <div className="border-t border-line py-14 md:border-t-0 md:pl-10">
            <p className="eyebrow">Have something similar in mind?</p>
            <p className="display mt-4 text-[clamp(1.8rem,3.5vw,2.8rem)]">Let's talk about it.</p>
            <ButtonLink to="/#contact" size="lg" className="mt-6">
              Start a project <ArrowRight size={16} />
            </ButtonLink>
          </div>
        </div>
      </section>
    </article>
  )
}
