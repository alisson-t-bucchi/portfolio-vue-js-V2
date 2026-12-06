import Layout from "./components/Layout"
import HeroSection from "./components/HeroSection"
import ProjectCardsNew from "./components/ProjectCardsNew"
import AboutMe from "./components/AboutMe"
import { CertificationsSection, ExperienceSection } from "./components/PortfolioHighlights"
import Testimonials from "./components/Testimonials"
import TechStack from "./components/TechStack"
import ShillsAndTechnology from "./components/SkillsAndTechnology"
import { Analytics } from "@vercel/analytics/react"
import { MotionConfig } from "motion/react"
import Contact from "./components/Contact"

function App() {
  return (
  <MotionConfig reducedMotion="user">
    <div className="min-h-screen bg-[#071426] text-white">
      <Layout>
        <HeroSection />
        <AboutMe />
        <ExperienceSection />
        <ProjectCardsNew />
        <ShillsAndTechnology />
        <CertificationsSection />
        <Testimonials />
        <Contact />
      </Layout>
      <Analytics />
    </div>
  </MotionConfig>
  )
}
export default App
