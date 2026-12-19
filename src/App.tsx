import { MotionConfig } from "motion/react"
import Background from "./components/Background"
import Book from "./components/Book"
import Sketchbook from "./components/Sketchbook"
import SketchDefs from "./sketch/SketchDefs"
import TopBar from "./components/TopBar"
import StepNav from "./components/StepNav"
import Hero from "./sections/Hero"
import About from "./sections/About"
import Skills from "./sections/Skills"
import Projects from "./sections/Projects"
import Experience from "./sections/Experience"
import Contact from "./sections/Contact"

/** One page per section, in the order of `sections`. */
const pages = [
  <Hero key="home" />,
  <About key="about" />,
  <Skills key="skills" />,
  <Projects key="projects" />,
  <Experience key="experience" />,
  <Contact key="contact" />,
]

export default function App() {
  return (
    // "user": respect the OS "reduce motion" setting for all animations
    <MotionConfig reducedMotion="user">
      <SketchDefs />
      <Background />
      <Sketchbook />
      <TopBar />
      <Book pages={pages} />
      <StepNav />
    </MotionConfig>
  )
}
