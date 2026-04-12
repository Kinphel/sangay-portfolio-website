import Hero from './sections/Hero'
import Marquee from './sections/Marquee'
import ProblemSolution from './sections/ProblemSolution'
import Benefits from './sections/Benefits'
import FeaturedProjects from './sections/FeaturedProjects'
import Process from './sections/Process'
import ExperiencePreview from './sections/ExperiencePreview'
import Ticker from './sections/Ticker'
import AboutPreview from './sections/AboutPreview'
import ContactCTA from './sections/ContactCTA'
import Footer from '../../components/footer/Footer'

export default function Home() {
  return (
    <div>
      <Hero />
      <Marquee />
      <ProblemSolution />
      <Benefits />
      <FeaturedProjects />
      <Process />
      <ExperiencePreview />
      <Ticker />
      <AboutPreview />
      <ContactCTA />
      <Footer />
    </div>
  )
}
