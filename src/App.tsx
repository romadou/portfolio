import { useEffect } from 'react'
import Navbar from '@/components/layout/Navbar'
import ShaderBackground from '@/components/effects/ShaderBackground'
import { ROUTES } from '@/config/routes'
import { navbarBrand } from '@/config/site'
import { siteMetadata } from '@/data/metadata'
import { navigationContent } from '@/data/navigation'
import { notFoundContent } from '@/data/notFound'
import { projectsContent } from '@/data/projects'
import { useLanguage } from '@/hooks/useLanguage'
import useNavigation from '@/hooks/useNavigation'
import About from '@/sections/About'
import Contact from '@/sections/Contact'
import Hero from '@/sections/Hero'
import NotFound from '@/sections/NotFound'
import Projects from '@/sections/Projects'

function App() {
  const { language } = useLanguage()
  const { pathname, isNotFound, navigate, syncPathnameFromScroll } = useNavigation()
  const { links, resumeLabel } = navigationContent[language]
  const isProjectsPage = pathname === ROUTES.projects

  useEffect(() => {
    if (isNotFound) {
      document.title = notFoundContent[language].pageTitle
    } else if (isProjectsPage) {
      document.title = projectsContent[language].pageTitle
    } else {
      document.title = siteMetadata[language].title
    }

    const existingRobotsMeta = document.querySelector('meta[name="robots"]')
    if (isNotFound) {
      if (existingRobotsMeta) {
        existingRobotsMeta.setAttribute('content', 'noindex')
      } else {
        const meta = document.createElement('meta')
        meta.setAttribute('name', 'robots')
        meta.setAttribute('content', 'noindex')
        document.head.appendChild(meta)
      }
    } else if (existingRobotsMeta) {
      existingRobotsMeta.remove()
    }
  }, [language, isNotFound, isProjectsPage])

  return (
    <div className="relative flex min-h-screen flex-col overflow-hidden bg-background text-foreground">
      <Navbar
        links={links}
        brand={navbarBrand}
        resumeText={resumeLabel}
        onNavigate={navigate}
        scrollSpyEnabled={!isNotFound && !isProjectsPage}
        activeHref={isProjectsPage ? ROUTES.projects : undefined}
        onActiveHrefChange={(activeHref) => syncPathnameFromScroll(activeHref ?? ROUTES.home)}
      />
      <ShaderBackground />
      <main id="top" className="relative flex flex-col pb-20 pt-24">
        {isNotFound ? (
          <NotFound pathname={pathname} onNavigate={navigate} />
        ) : isProjectsPage ? (
          <Projects />
        ) : (
          <>
            <Hero onNavigate={navigate} />
            <About />
            <Contact />
          </>
        )}
      </main>
    </div>
  )
}

export default App
