import { usePageMeta } from '../hooks/usePageMeta'
import { About } from '../sections/About'
import { Contact } from '../sections/Contact'
import { Hero } from '../sections/Hero'
import { Process } from '../sections/Process'
import { Projects } from '../sections/Projects'
import { Services } from '../sections/Services'
import { TechStack } from '../sections/TechStack'
import { WhyMe } from '../sections/WhyMe'
import { site } from '../data/site'

export default function Home() {
  usePageMeta(null, site.description)
  return (
    <>
      <Hero />
      <About />
      <Services />
      <Projects />
      <Process />
      <TechStack />
      <WhyMe />
      <Contact />
    </>
  )
}
