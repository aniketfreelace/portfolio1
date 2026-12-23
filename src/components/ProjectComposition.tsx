import { motion } from 'motion/react'
import type { Project } from '../types'
import { BrowserFrame, PhoneFrame } from './mockups/Frames'
import { previews, projectUrls } from './mockups/Previews'

/** Browser + phone composition for a project. Uses real screenshots when provided. */
export function ProjectComposition({
  project,
  phoneSide = 'right',
  interactive = true,
}: {
  project: Project
  phoneSide?: 'left' | 'right'
  interactive?: boolean
}) {
  const Desktop = previews[project.preview.desktop]
  const Mobile = previews[project.preview.mobile]
  const hover = interactive ? 'group-hover:-translate-y-1.5' : ''

  return (
    <div className="relative pb-[8%] pt-[2%]">
      <div className={`transition-transform duration-500 ease-out ${hover} ${phoneSide === 'right' ? 'mr-[14%]' : 'ml-[14%]'}`}>
        <BrowserFrame
          url={projectUrls[project.slug] ?? project.slug}
          image={project.media?.desktop}
          alt={`${project.name} desktop interface preview`}
        >
          <Desktop />
        </BrowserFrame>
      </div>
      <motion.div
        className={`absolute bottom-0 w-[25%] min-w-[96px] ${phoneSide === 'right' ? 'right-[2%]' : 'left-[2%]'}`}
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className={`transition-transform duration-500 ease-out ${interactive ? 'group-hover:-translate-y-4' : ''}`}>
          <PhoneFrame image={project.media?.mobile} alt={`${project.name} mobile interface preview`}>
            <Mobile />
          </PhoneFrame>
        </div>
      </motion.div>
    </div>
  )
}
