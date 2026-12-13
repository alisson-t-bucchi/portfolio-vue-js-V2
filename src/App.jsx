import Layout from "./components/layout/Layout"
import Presentation from "./features/presentation/Presentation"
import FeaturedProjects from "./features/projects/FeaturedProjects"
import AboutMe from "./features/about/AboutMe"
import { ExperienceAndCertifications } from "./features/experience/ExperienceAndCertifications"
import Testimonials from "./features/testimonials/Testimonials"
import SkillsAndTechnology from "./features/skills/SkillsAndTechnology"
import { Analytics } from "@vercel/analytics/react"
import { MotionConfig } from "motion/react"
import Contact from "./features/contact/Contact"

function App() {
  return (
  <MotionConfig reducedMotion="user">
    <div className="min-h-screen bg-[#071426] text-white">
      <Layout>
        <Presentation />
        <AboutMe />
        <ExperienceAndCertifications />
        <FeaturedProjects />
        <SkillsAndTechnology />
        <Testimonials />
        <Contact />
      </Layout>
      <Analytics />
    </div>
  </MotionConfig>
  )
}
export default App
