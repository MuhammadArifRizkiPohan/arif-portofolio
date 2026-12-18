import { useTheme } from './hooks'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import { Education, Experience } from './components/Experience'
import Contact from './components/Contact'
import Footer from './components/Footer'
import { BackToTop, CustomCursor, ScrollProgress } from './components/ui'

export default function App() {
  const [theme, toggleTheme] = useTheme()
  return (
    <>
      <a href="#about" className="sr-only z-[100] rounded-lg bg-accent px-4 py-2 text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4">Skip to content</a>
      <ScrollProgress />
      <CustomCursor />
      <Navbar theme={theme} onToggleTheme={toggleTheme} />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Education />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </>
  )
}
