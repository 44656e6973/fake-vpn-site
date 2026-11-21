import { Footer } from './components/layout/Footer'
import { Header } from './components/layout/Header'
import { AboutSection } from './components/sections/About/AboutSection'
import { ApproachSection } from './components/sections/Approach/ApproachSection'
import { ContactSection } from './components/sections/Contact/ContactSection'
import { Hero } from './components/sections/Hero/Hero'
import { ProjectsSection } from './components/sections/Projects/ProjectsSection'
import { ServicesSection } from './components/sections/Services/ServicesSection'
import { StackSection } from './components/sections/Stack/StackSection'

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <ServicesSection />
        <ApproachSection />
        <ProjectsSection />
        <StackSection />
        <AboutSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  )
}

export default App
