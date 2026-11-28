import Footer from '@/components/layout/Footer'
import { brandIconSrc, footerBrand, footerText } from '@/config/site'
import { socialLinks } from '@/data/socials'
import About from '@/sections/About'
import Hero from '@/sections/Hero'

function App() {
  return (
    <div className="relative flex min-h-screen flex-col overflow-hidden bg-background text-foreground">
      <main id="top" className="relative flex flex-col pb-20 pt-24">
        <Hero />
        <About />
      </main>
      <Footer links={socialLinks} brand={footerBrand} iconSrc={brandIconSrc} text={footerText} />
    </div>
  )
}

export default App
