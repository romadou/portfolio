import Navbar from '@/components/layout/Navbar'
import ShaderBackground from '@/components/effects/ShaderBackground'
import { navbarBrand } from '@/config/site'
import { navigationLinks, resumeLabel } from '@/data/navigation'
import About from '@/sections/About'
import Contact from '@/sections/Contact'
import Hero from '@/sections/Hero'

function App() {
  return (
    <div className="relative flex min-h-screen flex-col overflow-hidden bg-background text-foreground">
      <Navbar links={navigationLinks} brand={navbarBrand} resumeText={resumeLabel} />
      <ShaderBackground />
      <main id="top" className="relative flex flex-col pb-20 pt-24">
        <Hero />
        <About />
        <Contact />
      </main>
    </div>
  )
}

export default App
