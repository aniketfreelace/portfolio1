import { motion } from 'motion/react'
import { ArrowDownRight, ArrowRight, Check } from 'lucide-react'
import { BrowserFrame, PhoneFrame } from '../components/mockups/Frames'
import { previews } from '../components/mockups/Previews'
import { AvailabilityPill, ButtonLink } from '../components/ui'
import { heroStack } from '../data/content'
import { projects } from '../data/projects'
import { site } from '../data/site'

const ease = [0.22, 1, 0.36, 1] as const

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 22 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease },
})

export function Hero() {
  const gym = projects[0]
  const GymDash = previews[gym.preview.desktop]
  const GymApp = previews[gym.preview.mobile]
  const ClassApp = previews['class-app']

  return (
    <section id="home" className="relative overflow-hidden pt-[120px] md:pt-[148px]">
      {/* backdrop */}
      <div
        className="dot-grid pointer-events-none absolute inset-0 -z-10"
        style={{ maskImage: 'radial-gradient(ellipse 70% 60% at 50% 20%, #000 30%, transparent 75%)' }}
        aria-hidden
      />
      <div
        className="pointer-events-none absolute left-1/2 top-[420px] -z-10 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-accent opacity-[0.07] blur-[120px]"
        aria-hidden
      />

      <div className="container-x">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            {site.available && (
              <motion.div {...fadeUp(0)} className="mb-7">
                <AvailabilityPill />
              </motion.div>
            )}
            <h1 className="display text-[clamp(2.6rem,7vw,5.6rem)] text-balance">
              <motion.span {...fadeUp(0.06)} className="block text-muted">
                Turning Ideas Into
              </motion.span>
              <motion.span {...fadeUp(0.14)} className="block">
                Powerful Digital Products<span className="text-accent-ink">.</span>
              </motion.span>
            </h1>
          </div>

          <motion.div {...fadeUp(0.24)} className="lg:col-span-4 lg:pb-3">
            <p className="text-[17px] leading-relaxed text-muted text-pretty">
              I design and develop websites, mobile applications, and custom software that help businesses solve real
              problems and grow faster.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <ButtonLink to="/#projects" size="lg">
                View My Work
                <ArrowDownRight size={17} className="transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </ButtonLink>
              <ButtonLink to="/#contact" variant="secondary" size="lg">
                Let's Discuss Your Project
              </ButtonLink>
            </div>
          </motion.div>
        </div>

        {/* who + stack strip */}
        <motion.div
          {...fadeUp(0.34)}
          className="mt-12 flex flex-col gap-5 border-y border-line py-5 md:flex-row md:items-center md:justify-between"
        >
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-[14px] text-muted">
            {['Websites', 'Mobile apps', 'Custom business software', 'SaaS MVPs'].map((t) => (
              <li key={t} className="flex items-center gap-2">
                <Check size={14} className="text-accent-ink" strokeWidth={2.5} />
                {t}
              </li>
            ))}
          </ul>
          <ul className="flex flex-wrap items-center gap-2" aria-label="Core technologies">
            {heroStack.map((t) => (
              <li key={t} className="rounded-md border border-line bg-bg-2 px-2.5 py-1 font-mono text-[12px] text-muted">
                {t}
              </li>
            ))}
          </ul>
        </motion.div>

        {/* product composition */}
        <div className="relative mt-14 md:mt-20">
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, delay: 0.4, ease }}
            className="relative mx-auto w-[88%] md:w-[78%]"
          >
            <BrowserFrame url="gymconnect · owner dashboard" image={gym.media?.desktop} alt="GymConnect owner dashboard preview">
              <GymDash />
            </BrowserFrame>
          </motion.div>

          {/* left phone */}
          <motion.div
            initial={{ opacity: 0, y: 80 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, delay: 0.65, ease }}
            className="absolute bottom-[-6%] left-0 hidden w-[17%] md:block"
          >
            <PhoneFrame alt="Class Management System teacher app preview">
              <ClassApp />
            </PhoneFrame>
          </motion.div>

          {/* right phone */}
          <motion.div
            initial={{ opacity: 0, y: 80 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, delay: 0.55, ease }}
            className="absolute bottom-[-10%] right-0 w-[30%] md:bottom-[-6%] md:w-[19%]"
          >
            <PhoneFrame image={gym.media?.mobile} alt="GymConnect member app preview">
              <GymApp />
            </PhoneFrame>
          </motion.div>

          {/* floating API card */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 1.1, ease }}
            className="absolute right-[2%] top-[-5%] hidden rounded-xl border border-line-strong bg-bg-2/90 p-3.5 font-mono text-[11.5px] shadow-[0_20px_40px_-20px_rgb(0_0_0/0.6)] backdrop-blur-xl lg:block"
            aria-hidden
          >
            <p className="text-subtle">// QR check-in</p>
            <p className="mt-1.5">
              <span className="text-accent-ink">POST</span> <span className="text-fg">/api/checkins</span>
            </p>
            <p className="mt-1 flex items-center gap-2 text-muted">
              <span className="size-1.5 rounded-full bg-accent" /> 201 Created
            </p>
          </motion.div>

          {/* fade into page */}
          <div className="pointer-events-none absolute inset-x-0 bottom-[-12%] h-[40%] bg-gradient-to-t from-bg via-bg/70 to-transparent" aria-hidden />
        </div>

        <motion.p
          {...fadeUp(1.2)}
          className="relative mt-[6%] hidden items-center md:flex justify-center gap-2 pb-4 text-center font-mono text-[11px] uppercase tracking-[0.1em] text-subtle"
        >
          Interface previews from GymConnect &amp; Class Management System
          <ArrowRight size={12} />
          <a href="#projects" className="text-muted underline-offset-4 hover:text-fg hover:underline">
            see projects
          </a>
        </motion.p>
      </div>
    </section>
  )
}
