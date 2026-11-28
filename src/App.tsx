import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import ShaderBackground from '@/components/effects/ShaderBackground'
import { brandIconSrc, footerBrand, footerText, navbarBrand } from '@/config/site'
import { navigationLinks, resumeLabel } from '@/data/navigation'
import { socialLinks } from '@/data/socials'
import About from '@/sections/About'
import Hero from '@/sections/Hero'

function App() {
  return (
    <div className="relative flex min-h-screen flex-col overflow-hidden bg-background text-foreground">
      <Navbar links={navigationLinks} brand={navbarBrand} resumeText={resumeLabel} />
      <ShaderBackground />
      <main id="top" className="relative flex flex-col pb-20 pt-24">
        <Hero />
        <About />
      </main>
      <Footer links={socialLinks} brand={footerBrand} iconSrc={brandIconSrc} text={footerText} />
    </div>
  )
}

export default App
