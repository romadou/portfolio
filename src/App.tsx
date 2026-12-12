import Navbar from '@/components/layout/Navbar'
import ShaderBackground from '@/components/effects/ShaderBackground'
import { ROUTES } from '@/config/routes'
import { navbarBrand } from '@/config/site'
import { navigationContent } from '@/data/navigation'
import { useLanguage } from '@/hooks/useLanguage'
import useNavigation from '@/hooks/useNavigation'
import About from '@/sections/About'
import Contact from '@/sections/Contact'
import Hero from '@/sections/Hero'

function App() {
  const { language } = useLanguage()
  const { isNotFound, navigate, syncPathnameFromScroll } = useNavigation()
  const { links, resumeLabel } = navigationContent[language]

  return (
    <div className="relative flex min-h-screen flex-col overflow-hidden bg-background text-foreground">
      <Navbar
        links={links}
        brand={navbarBrand}
        resumeText={resumeLabel}
        onNavigate={navigate}
        scrollSpyEnabled={!isNotFound}
        onActiveHrefChange={(activeHref) => syncPathnameFromScroll(activeHref ?? ROUTES.home)}
      />
      <ShaderBackground />
      <main id="top" className="relative flex flex-col pb-20 pt-24">
        <Hero onNavigate={navigate} />
        <About />
        <Contact />
      </main>
    </div>
  )
}

export default App
